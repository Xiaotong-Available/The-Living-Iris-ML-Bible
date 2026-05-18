'use client';
import dynamic from 'next/dynamic';
import Link from 'next/link';

const AdjacencyMatrixDemo = dynamic(() => import('@/components/book6/AdjacencyMatrixDemo'), { ssr: false });
const GraphGalleryDemo = dynamic(() => import('@/components/book6/GraphGalleryDemo'), { ssr: false });
const KarateClubMatrixDemo = dynamic(() => import('@/components/book6/KarateClubMatrixDemo'), { ssr: false });
const ComplementGraphDemo = dynamic(() => import('@/components/book6/ComplementGraphDemo'), { ssr: false });
const SpecialGraphsDemo = dynamic(() => import('@/components/book6/SpecialGraphsDemo'), { ssr: false });
const DirectedGraphMatrixDemo = dynamic(() => import('@/components/book6/DirectedGraphMatrixDemo'), { ssr: false });
const BallPassingDemo = dynamic(() => import('@/components/book6/BallPassingDemo'), { ssr: false });

export default function Chapter18() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book6" className="text-blue-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl font-bold mb-4">Chapter 18: 从图到矩阵</h1>
          <p className="text-xl text-blue-100">
            图就是矩阵，矩阵就是图
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-blue-100">
            <span>🔢 邻接矩阵</span>
            <span>•</span>
            <span>🎯 传球问题</span>
            <span>•</span>
            <span>⚡ 矩阵乘法</span>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 mb-12 border border-blue-200">
          <h2 className="text-2xl font-bold text-blue-900 mb-4">关于图与矩阵的关系</h2>
          <div className="prose prose-slate max-w-none">
            <p className="text-lg text-slate-700 leading-relaxed mb-4">
              <strong>邻接矩阵</strong>是用矩阵表示图的一种方法。
              对于n个节点的图，邻接矩阵是n×n的方阵，
              元素aᵢⱼ表示节点i和节点j之间是否存在边（以及边的权重）。
            </p>
            <p className="text-slate-600 leading-relaxed">
              这种表示方法架起了图论与线性代数的桥梁，
              使我们可以用矩阵运算来解决图论问题，
              也可以将矩阵数据看作图来分析。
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
              18.1
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">无向图到邻接矩阵</h2>
              <p className="text-slate-500">对称矩阵表示无向连接</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              对于<strong>无向图</strong>，如果节点i和节点j之间存在边，
              则邻接矩阵中aᵢⱼ = aⱼᵢ = 1（或边的权重）。
              无向图的邻接矩阵是<strong>对称矩阵</strong>。
            </p>
          </div>

          <AdjacencyMatrixDemo />

          <div className="my-8">
            <GraphGalleryDemo />
          </div>

          <div className="my-8">
            <KarateClubMatrixDemo />
          </div>

          <div className="my-8">
            <ComplementGraphDemo />
          </div>

          <div className="my-8">
            <SpecialGraphsDemo />
          </div>

          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
              <h4 className="font-bold text-blue-800 mb-4">📊 基本定义</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div>• <strong>节点i到j有边：</strong>aᵢⱼ = 1</div>
                <div>• <strong>节点i到j无边：</strong>aᵢⱼ = 0</div>
                <div>• <strong>无向图：</strong>A = Aᵀ（对称）</div>
                <div>• <strong>有向图：</strong>A ≠ Aᵀ（非对称）</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
              <h4 className="font-bold text-green-800 mb-4">🎯 矩阵特性</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div>• <strong>列和：</strong>节点入度</div>
                <div>• <strong>行和：</strong>节点出度</div>
                <div>• <strong>主对角线：</strong>自环</div>
                <div>• <strong>元素值：</strong>边的权重</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
              <h4 className="font-bold text-purple-800 mb-4">💻 图↔矩阵</h4>
              <div className="text-xs text-slate-700 space-y-2 font-mono">
                <div className="p-2 bg-white rounded">nx.adjacency_matrix(G)</div>
                <div className="p-2 bg-white rounded">nx.to_numpy_matrix(G)</div>
                <div className="p-2 bg-white rounded">nx.Graph(A)</div>
              </div>
            </div>
          </div>

          <div className="mt-6 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-6 border border-yellow-300">
            <div className="flex gap-3">
              <span className="text-yellow-600 text-2xl">💡</span>
              <div>
                <div className="font-bold text-yellow-900 mb-2">重要性质</div>
                <div className="text-sm text-yellow-800 space-y-2">
                  <p>
                    • <strong>对称矩阵：</strong>无向图的邻接矩阵是对称矩阵，
                    这意味着可以进行特征值分解和谱分析
                  </p>
                  <p>
                    • <strong>稀疏矩阵：</strong>真实网络的邻接矩阵通常很稀疏，
                    大部分元素为0
                  </p>
                  <p>
                    • <strong>完全图：</strong>邻接矩阵可以写成 J - I（全1矩阵减单位矩阵）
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
            <span className="flex items-center justify-center w-12 h-12 bg-green-100 text-green-700 rounded-xl font-bold text-lg">
              18.2
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">有向图到邻接矩阵</h2>
              <p className="text-slate-500">非对称矩阵表示有向连接</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              对于<strong>有向图</strong>，如果存在从节点i到节点j的有向边，
              则aᵢⱼ = 1，但aⱼᵢ不一定等于1。
              有向图的邻接矩阵<strong>通常不对称</strong>。
            </p>
          </div>

          <DirectedGraphMatrixDemo />

          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
              <h4 className="font-bold text-blue-800 mb-4">入度与出度</h4>
              <div className="text-sm text-slate-700 space-y-3">
                <div className="p-4 bg-white rounded border">
                  <div className="font-semibold text-blue-700 mb-2">列和 = 入度</div>
                  <div className="text-xs space-y-1">
                    <div>邻接矩阵第j列的和 = 节点j的入度</div>
                    <div className="font-mono mt-2">Σᵢ aᵢⱼ = deg⁻(j)</div>
                  </div>
                </div>
                <div className="p-4 bg-white rounded border">
                  <div className="font-semibold text-green-700 mb-2">行和 = 出度</div>
                  <div className="text-xs space-y-1">
                    <div>邻接矩阵第i行的和 = 节点i的出度</div>
                    <div className="font-mono mt-2">Σⱼ aᵢⱼ = deg⁺(i)</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
              <h4 className="font-bold text-purple-800 mb-4">矩阵乘法</h4>
              <div className="text-sm text-slate-700 space-y-3">
                <div className="p-4 bg-white rounded border">
                  <div className="font-semibold text-purple-700 mb-2">A @ Aᵀ</div>
                  <div className="text-xs space-y-1">
                    <div>• 对角线元素 = 出度</div>
                    <div>• 非对角线 = 共同指向的节点数</div>
                  </div>
                </div>
                <div className="p-4 bg-white rounded border">
                  <div className="font-semibold text-blue-700 mb-2">Aᵀ @ A</div>
                  <div className="text-xs space-y-1">
                    <div>• 对角线元素 = 入度</div>
                    <div>• 非对角线 = 共同来源的节点数</div>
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
              18.3
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">传球问题</h2>
              <p className="text-slate-500">用邻接矩阵的幂解决组合问题</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              邻接矩阵的<strong>n次幂A<sup>n</sup></strong>可以告诉我们：
              从节点i到节点j，经过<strong>n步路径</strong>的数量。
              这个性质可以用来解决很多有趣的组合数学问题。
            </p>
          </div>

          <BallPassingDemo />

          <div className="mt-8 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-200">
            <h4 className="font-bold text-indigo-800 mb-4">矩阵幂的含义</h4>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="p-4 bg-white rounded border">
                  <div className="font-semibold text-indigo-700 mb-2">A²[i][j]</div>
                  <div className="text-sm text-slate-700">
                    从节点i到节点j，<br/>
                    经过<strong>2步路径</strong>的数量
                  </div>
                </div>
                <div className="p-4 bg-white rounded border">
                  <div className="font-semibold text-purple-700 mb-2">A³[i][j]</div>
                  <div className="text-sm text-slate-700">
                    从节点i到节点j，<br/>
                    经过<strong>3步路径</strong>的数量
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <div className="p-4 bg-white rounded border">
                  <div className="font-semibold text-blue-700 mb-2">Aⁿ[i][j]</div>
                  <div className="text-sm text-slate-700">
                    从节点i到节点j，<br/>
                    经过<strong>n步路径</strong>的数量
                  </div>
                </div>
                <div className="p-4 bg-white rounded border">
                  <div className="font-semibold text-green-700 mb-2">应用场景</div>
                  <div className="text-sm text-slate-700">
                    • 传球问题<br/>
                    • 路径计数<br/>
                    • 随机游走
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
          <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl p-8 border border-slate-200">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">本章小结</h2>
            
            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                图与矩阵之间的对应关系为我们提供了分析网络的新视角。
                通过邻接矩阵，图论问题可以转化为线性代数问题，
                反过来，矩阵数据也可以看作图来进行网络分析。
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-800 mb-4">📊 核心要点</h3>
                <div className="space-y-3 text-sm text-slate-700">
                  <div className="flex items-start gap-3">
                    <span className="text-blue-600 font-bold">1.</span>
                    <div>
                      <div className="font-semibold">邻接矩阵</div>
                      <div className="text-xs text-slate-500">用n×n矩阵表示n个节点的图</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-green-600 font-bold">2.</span>
                    <div>
                      <div className="font-semibold">对称性</div>
                      <div className="text-xs text-slate-500">无向图→对称矩阵，有向图→非对称矩阵</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-purple-600 font-bold">3.</span>
                    <div>
                      <div className="font-semibold">矩阵乘法</div>
                      <div className="text-xs text-slate-500">A<sup>n</sup>表示n步路径的数量</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-orange-600 font-bold">4.</span>
                    <div>
                      <div className="font-semibold">度数计算</div>
                      <div className="text-xs text-slate-500">通过行和/列和计算节点度数</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-800 mb-4">🔗 后续章节预告</h3>
                <div className="text-sm text-slate-700 space-y-3">
                  <div className="p-3 bg-blue-50 rounded border border-blue-200">
                    <div className="font-semibold text-blue-800 mb-1">更多矩阵即图</div>
                    <div className="text-xs">
                      • 距离矩阵<br/>
                      • 相似度矩阵<br/>
                      • 协方差矩阵<br/>
                      • 相关系数矩阵
                    </div>
                  </div>
                  <div className="p-3 bg-purple-50 rounded border border-purple-200">
                    <div className="font-semibold text-purple-800 mb-1">谱分析</div>
                    <div className="text-xs">
                      利用特征值分解分析图的结构性质
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-200">
              <h3 className="font-bold text-blue-900 mb-4">💡 核心思想</h3>
              <div className="text-slate-800 space-y-2">
                <p className="text-lg font-semibold text-center">
                  图就是矩阵，矩阵就是图
                </p>
                <div className="text-sm text-center space-y-1">
                  <p>有数据的地方，必有矩阵</p>
                  <p>有矩阵的地方，更有向量</p>
                  <p>有向量的地方，就有几何</p>
                  <p>有几何的地方，皆有空间</p>
                  <p className="font-semibold text-blue-700">图与矩阵，殊途同归</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="mt-12 flex justify-between items-center">
          <Link 
            href="/book6/ch17" 
            className="px-6 py-3 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg font-semibold transition-colors"
          >
            ← 上一章：图的结构
          </Link>
          <Link 
            href="/book6/ch19" 
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors"
          >
            下一章：更多矩阵即图 →
          </Link>
        </div>
      </main>
    </div>
  );
}
