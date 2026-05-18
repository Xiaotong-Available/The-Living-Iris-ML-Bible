'use client';
import dynamic from 'next/dynamic';
import Link from 'next/link';

const PathCountingDemo = dynamic(() => import('@/components/book6/PathCountingDemo'), { ssr: false });
const TransitionMatrixDemo = dynamic(() => import('@/components/book6/TransitionMatrixDemo'), { ssr: false });
const DirectedGraphDemo = dynamic(() => import('@/components/book6/DirectedGraphDemo'), { ssr: false });
const MarkovChainDemo = dynamic(() => import('@/components/book6/MarkovChainDemo'), { ssr: false });

export default function Chapter20() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book6" className="text-indigo-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl font-bold mb-4">Chapter 20: 转移矩阵</h1>
          <p className="text-xl text-indigo-100">
            图、线性代数、概率统计、马尔科夫链的合体
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-indigo-100">
            <span>🔢 路径计数</span>
            <span>•</span>
            <span>📊 状态转移</span>
            <span>•</span>
            <span>🎲 马尔科夫链</span>
            <span>•</span>
            <span>⚖️ 稳态收敛</span>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-8 mb-12 border border-indigo-200">
          <h2 className="text-2xl font-bold text-indigo-900 mb-4">图与概率的完美结合</h2>
          <div className="prose prose-slate max-w-none">
            <p className="text-lg text-slate-700 leading-relaxed mb-4">
              本章将<strong>图的邻接矩阵</strong>与<strong>马尔科夫链的转移矩阵</strong>联系起来。
              邻接矩阵描述图的连接关系，而转移矩阵描述状态间的转移概率。
              通过归一化，邻接矩阵可以转化为转移矩阵。
            </p>
            <p className="text-slate-600 leading-relaxed">
              这种联系不仅优美，而且实用：它让我们可以用矩阵运算来模拟随机过程，
              用图论工具来分析概率系统。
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
              20.1
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">再看邻接矩阵</h2>
              <p className="text-slate-500">矩阵的幂 = 路径计数</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              前面我们学习了邻接矩阵表示图的连接关系。
              现在我们发现：<strong>邻接矩阵的n次幂A<sup>n</sup></strong>有着深刻的组合意义——
              A<sup>n</sup>[i][j]表示从节点i到节点j经过<strong>恰好n步</strong>的路径数量。
            </p>
          </div>

          <PathCountingDemo />

          <div className="mt-8 bg-gradient-to-br from-orange-50 to-yellow-50 rounded-xl p-6 border border-orange-200">
            <h4 className="font-bold text-orange-800 mb-4">🎯 矩阵乘法的组合意义</h4>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="text-sm text-slate-700 space-y-3">
                <div className="p-4 bg-white rounded border">
                  <div className="font-semibold text-orange-700 mb-2">A<sup>1</sup> = A</div>
                  <div className="text-xs">
                    • 直达路径（0个中间节点）<br/>
                    • A[i][j] = 1表示i和j直接相连<br/>
                    • 例如：a → f（1条路径）
                  </div>
                </div>
                <div className="p-4 bg-white rounded border">
                  <div className="font-semibold text-blue-700 mb-2">A<sup>2</sup></div>
                  <div className="text-xs">
                    • 途径1个中间节点<br/>
                    • A²[i][j]表示i经过某个k到达j<br/>
                    • 例如：a → b → f, a → c → f（2条路径）
                  </div>
                </div>
              </div>
              <div className="text-sm text-slate-700 space-y-3">
                <div className="p-4 bg-white rounded border">
                  <div className="font-semibold text-green-700 mb-2">A<sup>3</sup></div>
                  <div className="text-xs">
                    • 途径2个中间节点<br/>
                    • 路径数量指数增长<br/>
                    • 例如：a → b → a → f等（13条路径）
                  </div>
                </div>
                <div className="p-4 bg-white rounded border">
                  <div className="font-semibold text-purple-700 mb-2">A + A² + A³</div>
                  <div className="text-xs">
                    • 不超过3步的所有路径<br/>
                    • 累加不同长度的路径数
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
            <span className="flex items-center justify-center w-12 h-12 bg-green-100 text-green-700 rounded-xl font-bold text-lg">
              20.2
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">转移矩阵：可能性</h2>
              <p className="text-slate-500">从连接关系到转移概率</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              如果我们在邻接矩阵的基础上，假设从每个节点出发到其相邻节点的<strong>可能性相同</strong>，
              就可以得到<strong>转移矩阵</strong>。方法是：将邻接矩阵的每列（或每行）除以该列（或行）的和，
              使其归一化为概率分布。
            </p>
          </div>

          <TransitionMatrixDemo />

          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
              <h4 className="font-bold text-blue-800 mb-4">📐 两种归一化方式</h4>
              <div className="text-sm text-slate-700 space-y-3">
                <div className="p-4 bg-white rounded border">
                  <div className="font-semibold text-blue-700 mb-2">列归一化：T</div>
                  <div className="text-xs space-y-1">
                    <div>• T[i][j] = A[i][j] / Σ<sub>k</sub>A[k][j]</div>
                    <div>• 每列元素和 = 1</div>
                    <div>• x<sub>i+1</sub> = T · x<sub>i</sub></div>
                    <div>• 状态向量为列向量</div>
                  </div>
                </div>
                <div className="p-4 bg-white rounded border">
                  <div className="font-semibold text-green-700 mb-2">行归一化：T<sup>T</sup></div>
                  <div className="text-xs space-y-1">
                    <div>• T<sup>T</sup>[i][j] = A[i][j] / Σ<sub>k</sub>A[i][k]</div>
                    <div>• 每行元素和 = 1</div>
                    <div>• x<sub>i+1</sub> = x<sub>i</sub> · T<sup>T</sup></div>
                    <div>• 状态向量为行向量</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
              <h4 className="font-bold text-purple-800 mb-4">🔄 状态转移</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <p>
                  转移矩阵描述了<strong>从当前状态到下一状态的概率</strong>。
                </p>
                <div className="p-4 bg-white rounded border text-center">
                  <div className="font-mono text-sm mb-2">
                    x<sub>i+1</sub> = T · x<sub>i</sub>
                  </div>
                  <div className="text-xs text-slate-600">
                    通过矩阵-向量乘法<br/>
                    计算下一时刻的状态分布
                  </div>
                </div>
                <p className="text-xs text-slate-600">
                  对于无向图，邻接矩阵是对称矩阵；
                  对于有向图，邻接矩阵通常不对称。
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
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-orange-100 text-orange-700 rounded-xl font-bold text-lg">
              20.3
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">转移矩阵：有向图</h2>
              <p className="text-slate-500">非对称邻接矩阵与转移矩阵</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              有向图的邻接矩阵通常<strong>不对称</strong>。
              对于有向图，转移矩阵同样可以通过归一化得到。
              经典例子包括<strong>"鸡兔互变"</strong>和<strong>航班网络</strong>。
              通过交互式动画，我们将揭示状态向量如何通过矩阵乘法实现转移。
            </p>
          </div>

          <DirectedGraphDemo />
        </section>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
              20.4
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">马尔科夫链</h2>
              <p className="text-slate-500">无记忆性质与稳态收敛</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong>马尔科夫链</strong>是具有离散状态的马尔科夫过程。
              其核心特征是<strong>"无记忆"性质</strong>：
              系统的下一状态只依赖于当前状态，与如何到达当前状态无关。
              满足不可约、非周期、正常返三个条件的马尔科夫链，会收敛到唯一的<strong>稳态分布</strong>。
            </p>
          </div>

          <MarkovChainDemo />

          <div className="mt-8 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-200">
            <h4 className="font-bold text-indigo-800 mb-4">🎯 马尔科夫链的三大性质</h4>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-lg p-4 border-2 border-blue-200">
                <div className="font-semibold text-blue-800 mb-3">1. 不可约性 (Irreducible)</div>
                <div className="text-sm text-slate-700 space-y-2">
                  <div className="p-3 bg-blue-50 rounded text-xs">
                    <strong>定义：</strong>从任何状态都可以到达任何其他状态
                  </div>
                  <div className="p-3 bg-slate-50 rounded text-xs">
                    <strong>反例：</strong>图中有不连通的分量
                  </div>
                  <div className="text-xs text-slate-600">
                    保证能探索整个状态空间
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 border-2 border-green-200">
                <div className="font-semibold text-green-800 mb-3">2. 非周期性 (Aperiodic)</div>
                <div className="text-sm text-slate-700 space-y-2">
                  <div className="p-3 bg-green-50 rounded text-xs">
                    <strong>定义：</strong>返回同一状态不需要固定步数
                  </div>
                  <div className="p-3 bg-slate-50 rounded text-xs">
                    <strong>反例：</strong>只能在特定步数返回（周期图）
                  </div>
                  <div className="text-xs text-slate-600">
                    避免陷入固定循环
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 border-2 border-purple-200">
                <div className="font-semibold text-purple-800 mb-3">3. 正常返 (Positive Recurrent)</div>
                <div className="text-sm text-slate-700 space-y-2">
                  <div className="p-3 bg-purple-50 rounded text-xs">
                    <strong>定义：</strong>期望返回时间有限
                  </div>
                  <div className="p-3 bg-slate-50 rounded text-xs">
                    <strong>反例：</strong>从某状态出发无法返回（暂态）
                  </div>
                  <div className="text-xs text-slate-600">
                    保证状态会被反复访问
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 p-4 bg-white rounded-lg border-2 border-indigo-300">
              <div className="text-center">
                <div className="text-lg font-bold text-indigo-800 mb-2">
                  不可约 + 非周期 + 正常返 → 唯一稳态分布
                </div>
                <div className="text-sm text-slate-600">
                  无论从哪个状态开始，最终都会收敛到相同的概率分布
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
          <div className="bg-gradient-to-br from-slate-50 to-indigo-50 rounded-2xl p-8 border border-slate-200">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">本章小结</h2>
            
            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                本章将<strong>图论</strong>、<strong>线性代数</strong>和<strong>概率统计</strong>三个领域完美融合。
                邻接矩阵不仅描述图的连接关系，通过归一化还可以变成描述状态转移的概率矩阵。
                马尔科夫链则是这一框架下最重要的应用。
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-800 mb-4">🎯 核心概念</h3>
                <div className="space-y-3 text-sm text-slate-700">
                  <div className="flex items-start gap-3">
                    <span className="text-blue-600 font-bold text-xl">1</span>
                    <div>
                      <div className="font-semibold">矩阵幂的意义</div>
                      <div className="text-xs text-slate-500">
                        A<sup>n</sup>[i][j] = 从i到j经过n步的路径数
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-green-600 font-bold text-xl">2</span>
                    <div>
                      <div className="font-semibold">邻接矩阵→转移矩阵</div>
                      <div className="text-xs text-slate-500">
                        通过归一化（列或行和为1）
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-purple-600 font-bold text-xl">3</span>
                    <div>
                      <div className="font-semibold">马尔科夫链</div>
                      <div className="text-xs text-slate-500">
                        无记忆性质 + 稳态收敛
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-orange-600 font-bold text-xl">4</span>
                    <div>
                      <div className="font-semibold">有向图 vs 无向图</div>
                      <div className="text-xs text-slate-500">
                        对称矩阵 vs 非对称矩阵
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-800 mb-4">💡 关键公式</h3>
                <div className="space-y-3 text-sm">
                  <div className="p-3 bg-blue-50 rounded border border-blue-200">
                    <div className="font-semibold text-blue-800 mb-1">路径计数</div>
                    <div className="font-mono text-xs">
                      A<sup>n</sup> = A · A · ... · A (n次)
                    </div>
                  </div>
                  <div className="p-3 bg-green-50 rounded border border-green-200">
                    <div className="font-semibold text-green-800 mb-1">转移矩阵</div>
                    <div className="font-mono text-xs">
                      T[i][j] = A[i][j] / Σ<sub>k</sub>A[k][j]
                    </div>
                  </div>
                  <div className="p-3 bg-purple-50 rounded border border-purple-200">
                    <div className="font-semibold text-purple-800 mb-1">状态转移</div>
                    <div className="font-mono text-xs">
                      x<sub>i+1</sub> = T · x<sub>i</sub>
                    </div>
                  </div>
                  <div className="p-3 bg-orange-50 rounded border border-orange-200">
                    <div className="font-semibold text-orange-800 mb-1">马尔科夫性质</div>
                    <div className="font-mono text-xs">
                      P(X<sub>i+1</sub>|X<sub>i</sub>) 独立于历史
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-200">
              <h3 className="font-bold text-indigo-900 mb-4 text-center text-xl">
                ✨ 三位一体的优雅 ✨
              </h3>
              <div className="text-slate-800 space-y-2 text-center">
                <p className="text-lg font-semibold">图 ⇄ 矩阵 ⇄ 概率</p>
                <div className="grid grid-cols-3 gap-4 mt-4 text-sm">
                  <div className="p-3 bg-white rounded border">
                    <div className="font-bold text-blue-700 mb-1">图论视角</div>
                    <div className="text-xs text-slate-600">
                      节点、边、路径、连通性
                    </div>
                  </div>
                  <div className="p-3 bg-white rounded border">
                    <div className="font-bold text-green-700 mb-1">矩阵视角</div>
                    <div className="text-xs text-slate-600">
                      邻接矩阵、矩阵幂、特征值
                    </div>
                  </div>
                  <div className="p-3 bg-white rounded border">
                    <div className="font-bold text-purple-700 mb-1">概率视角</div>
                    <div className="text-xs text-slate-600">
                      状态、转移、稳态、收敛
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="mt-12 flex justify-between items-center">
          <Link 
            href="/book6/ch19" 
            className="px-6 py-3 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg font-semibold transition-colors"
          >
            ← 上一章：成对度量矩阵
          </Link>
          <Link 
            href="/book6/ch21" 
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold transition-colors"
          >
            下一章：其他矩阵 →
          </Link>
        </div>
      </main>
    </div>
  );
}
