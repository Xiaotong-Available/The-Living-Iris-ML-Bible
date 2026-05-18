'use client';
import dynamic from 'next/dynamic';
import Link from 'next/link';

const PairwiseDistanceDemo = dynamic(() => import('@/components/book6/PairwiseDistanceDemo'), { ssr: false });
const GaussianKernelDemo = dynamic(() => import('@/components/book6/GaussianKernelDemo'), { ssr: false });
const CorrelationMatrixDemo = dynamic(() => import('@/components/book6/CorrelationMatrixDemo'), { ssr: false });

export default function Chapter19() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book6" className="text-purple-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl font-bold mb-4">Chapter 19: 成对度量矩阵</h1>
          <p className="text-xl text-purple-100">
            成对距离矩阵、亲近度矩阵、相关性系数矩阵，都是图
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-purple-100">
            <span>📏 成对距离</span>
            <span>•</span>
            <span>🎯 高斯核</span>
            <span>•</span>
            <span>🔗 相关性网络</span>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 mb-12 border border-purple-200">
          <h2 className="text-2xl font-bold text-purple-900 mb-4">矩阵即图的新视角</h2>
          <div className="prose prose-slate max-w-none">
            <p className="text-lg text-slate-700 leading-relaxed mb-4">
              上一章我们学习了如何用<strong>邻接矩阵</strong>表示图。
              这一章，我们要反过来思考：很多我们熟悉的矩阵，
              比如<strong>成对距离矩阵</strong>、<strong>协方差矩阵</strong>、<strong>相关性系数矩阵</strong>，
              都可以看作是图的邻接矩阵！
            </p>
            <p className="text-slate-600 leading-relaxed">
              这个观察为我们提供了分析数据的全新视角：
              每个矩阵都隐藏着一张图，每张图都揭示着数据间的关系。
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
              19.1
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">成对距离矩阵</h2>
              <p className="text-slate-500">距离矩阵即完全图</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              给定n个样本点，计算它们两两之间的欧氏距离，得到一个n×n的<strong>成对距离矩阵</strong>。
              这个矩阵可以看作一个<strong>完全图</strong>的邻接矩阵，其中边的权重就是距离。
            </p>
          </div>

          <PairwiseDistanceDemo />

          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
              <h4 className="font-bold text-blue-800 mb-4">📊 完全图</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <p>
                  • <strong>定义：</strong>每两个节点之间都有边连接
                </p>
                <p>
                  • <strong>边数：</strong>n(n-1)/2
                </p>
                <p>
                  • <strong>距离矩阵：</strong>对称矩阵，主对角线为0
                </p>
                <div className="mt-3 p-3 bg-white rounded border">
                  <div className="font-semibold text-blue-700 mb-1">颜色映射</div>
                  <div className="text-xs">
                    红色 = 距离近 | 蓝色 = 距离远
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
              <h4 className="font-bold text-green-800 mb-4">✂️ 阈值切割</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <p>
                  通过设定距离阈值，可以"切割"数据：
                </p>
                <div className="space-y-2">
                  <div className="p-2 bg-white rounded border">
                    <strong>阈值 = 10：</strong>完全图，所有点都连接
                  </div>
                  <div className="p-2 bg-white rounded border">
                    <strong>阈值 = 6：</strong>部分连接，出现簇
                  </div>
                  <div className="p-2 bg-white rounded border">
                    <strong>阈值 = 4：</strong>明显分为两簇
                  </div>
                </div>
                <div className="mt-3 p-3 bg-green-100 rounded text-green-800">
                  <strong>💡 这就是聚类的基本思想！</strong>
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
              19.2
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">亲近度矩阵：高斯核函数</h2>
              <p className="text-slate-500">将距离转化为"亲近度"</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              通过<strong>高斯核函数</strong>，我们可以把距离"翻转"成亲近度：
              距离越小，亲近度越大；距离越大，亲近度越小。
              这个转换在机器学习中应用广泛。
            </p>
          </div>

          <GaussianKernelDemo />

          <div className="mt-8 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-200">
            <h4 className="font-bold text-indigo-800 mb-4">高斯核函数的魔力</h4>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white rounded-lg p-4 border">
                <div className="font-semibold text-indigo-700 mb-2">📐 数学公式</div>
                <div className="text-sm text-slate-700">
                  <div className="font-mono text-center mb-2">
                    K(d) = exp(-d² / 2σ²)
                  </div>
                  <div className="text-xs">
                    • d：距离<br/>
                    • σ：核宽度参数<br/>
                    • K：亲近度 ∈ [0, 1]
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 border">
                <div className="font-semibold text-green-700 mb-2">🎚️ 参数 σ 的作用</div>
                <div className="text-sm text-slate-700 text-xs space-y-1">
                  <div><strong>σ 小：</strong>快速衰减，局部影响</div>
                  <div><strong>σ 中：</strong>平衡衰减，适中影响</div>
                  <div><strong>σ 大：</strong>缓慢衰减，全局影响</div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 border">
                <div className="font-semibold text-purple-700 mb-2">🔧 应用场景</div>
                <div className="text-sm text-slate-700 text-xs space-y-1">
                  <div>• 核方法（SVM）</div>
                  <div>• 谱聚类</div>
                  <div>• 高斯过程</div>
                  <div>• 特征工程</div>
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
              19.3
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">相关性系数矩阵</h2>
              <p className="text-slate-500">每个相关性矩阵，都是一副图</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong>相关性系数矩阵</strong>、<strong>协方差矩阵</strong>、<strong>格拉姆矩阵</strong>
              都可以看作图的邻接矩阵。通过设定阈值并二值化，
              我们可以将连续的相关性值转换为离散的连接关系。
            </p>
          </div>

          <CorrelationMatrixDemo />

          <div className="mt-8 bg-gradient-to-br from-orange-50 to-yellow-50 rounded-xl p-6 border border-orange-200">
            <h4 className="font-bold text-orange-800 mb-4">🎯 真实应用：股票相关性网络</h4>
            <div className="text-sm text-slate-700 space-y-4">
              <p>
                在金融领域，我们经常需要分析股票之间的相关性。
                通过将相关性系数矩阵转换为图，可以：
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 bg-white rounded border">
                  <div className="font-semibold text-orange-700 mb-2">1. 发现行业板块</div>
                  <div className="text-xs">
                    高度相关的股票形成社区，通常属于同一行业
                  </div>
                </div>
                <div className="p-4 bg-white rounded border">
                  <div className="font-semibold text-blue-700 mb-2">2. 识别关键股票</div>
                  <div className="text-xs">
                    中心性高的节点是行业的"领头羊"
                  </div>
                </div>
                <div className="p-4 bg-white rounded border">
                  <div className="font-semibold text-green-700 mb-2">3. 优化投资组合</div>
                  <div className="text-xs">
                    选择相关性低的股票，降低风险
                  </div>
                </div>
                <div className="p-4 bg-white rounded border">
                  <div className="font-semibold text-purple-700 mb-2">4. 检测异常</div>
                  <div className="text-xs">
                    孤立节点或弱连接可能表示异常行为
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
                本章介绍了一个重要观察：<strong>很多常见的矩阵都可以看作图的邻接矩阵</strong>。
                这个视角架起了线性代数、统计学和图论之间的桥梁，
                让我们可以用图的工具来分析矩阵数据。
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-800 mb-4">🎯 三种矩阵</h3>
                <div className="space-y-3 text-sm text-slate-700">
                  <div className="flex items-start gap-3">
                    <span className="text-blue-600 font-bold text-xl">1</span>
                    <div>
                      <div className="font-semibold">成对距离矩阵</div>
                      <div className="text-xs text-slate-500">
                        完全图，边权重=距离，通过阈值切割实现聚类
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-green-600 font-bold text-xl">2</span>
                    <div>
                      <div className="font-semibold">亲近度矩阵（高斯核）</div>
                      <div className="text-xs text-slate-500">
                        距离→亲近度，参数σ控制影响范围
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-purple-600 font-bold text-xl">3</span>
                    <div>
                      <div className="font-semibold">相关性系数矩阵</div>
                      <div className="text-xs text-slate-500">
                        二值化→邻接矩阵，应用于网络分析
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-800 mb-4">💡 核心洞察</h3>
                <div className="space-y-4">
                  <div className="p-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
                    <div className="font-bold text-blue-800 text-center mb-2">
                      矩阵即图，图即矩阵
                    </div>
                    <div className="text-xs text-slate-700 text-center">
                      有了这个视角，线性代数=图论
                    </div>
                  </div>
                  <div className="text-sm text-slate-700 space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-green-600">✓</span>
                      <span>协方差矩阵 → 变量关系图</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-green-600">✓</span>
                      <span>格拉姆矩阵 → 样本相似度图</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-green-600">✓</span>
                      <span>距离矩阵 → 数据空间图</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
              <h3 className="font-bold text-purple-900 mb-4 text-center text-xl">
                ✨ 统一的视角：数据、矩阵、图 ✨
              </h3>
              <div className="text-sm text-slate-800 space-y-2 text-center">
                <p className="text-lg">有数据的地方，必有矩阵</p>
                <p className="text-lg">有矩阵的地方，就有图</p>
                <p className="text-lg">有图的地方，可见关系</p>
                <p className="text-xl font-bold text-purple-700 mt-4">
                  数据 ⇄ 矩阵 ⇄ 图，三位一体
                </p>
              </div>
            </div>
          </div>
        </section>

        <div className="mt-12 flex justify-between items-center">
          <Link 
            href="/book6/ch18" 
            className="px-6 py-3 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg font-semibold transition-colors"
          >
            ← 上一章：从图到矩阵
          </Link>
          <Link 
            href="/book6/ch20" 
            className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold transition-colors"
          >
            下一章：转移矩阵 →
          </Link>
        </div>
      </main>
    </div>
  );
}
