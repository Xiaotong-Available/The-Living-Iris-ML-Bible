'use client';
import dynamic from 'next/dynamic';
import Link from 'next/link';

const IncidenceMatrixDemo = dynamic(() => import('@/components/book6/IncidenceMatrixDemo'), { ssr: false });
const DegreeMatrixDemo = dynamic(() => import('@/components/book6/DegreeMatrixDemo'), { ssr: false });
const LaplacianMatrixDemo = dynamic(() => import('@/components/book6/LaplacianMatrixDemo'), { ssr: false });

export default function Chapter21() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-orange-600 to-red-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book6" className="text-orange-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl font-bold mb-4">Chapter 21: 其他矩阵</h1>
          <p className="text-xl text-orange-100">
            关联矩阵、度矩阵、拉普拉斯矩阵
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-orange-100">
            <span>🔗 节点-边关系</span>
            <span>•</span>
            <span>📊 度矩阵</span>
            <span>•</span>
            <span>🎯 拉普拉斯谱</span>
            <span>•</span>
            <span>🌐 谱聚类</span>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl p-8 mb-12 border border-orange-200">
          <h2 className="text-2xl font-bold text-orange-900 mb-4">图的矩阵表示：不止邻接矩阵</h2>
          <div className="prose prose-slate max-w-none">
            <p className="text-lg text-slate-700 leading-relaxed mb-4">
              前面我们学习了<strong>邻接矩阵</strong>来表示图的连接关系。
              本章介绍图论中的其他重要矩阵：
              <strong>关联矩阵</strong>（节点-边关系）、
              <strong>度矩阵</strong>（节点度数）、
              <strong>拉普拉斯矩阵</strong>（图的谱性质）。
            </p>
            <p className="text-slate-600 leading-relaxed">
              这些矩阵不仅是图的不同表示方式，更是分析图结构、
              实现图算法（如谱聚类）的基础工具。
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
            <span className="flex items-center justify-center w-12 h-12 bg-orange-100 text-orange-700 rounded-xl font-bold text-lg">
              21.2
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">关联矩阵</h2>
              <p className="text-slate-500">节点与边的关系矩阵（V × E）</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong>关联矩阵（Incidence Matrix）</strong>的行对应节点，列对应边。
              对于有V个节点、E条边的图，关联矩阵的形状为V × E。
              无向图中元素为0或1，有向图中元素为-1、0或+1（表示边的方向）。
            </p>
          </div>

          <IncidenceMatrixDemo />

          <div className="mt-8 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <h4 className="font-bold text-blue-800 mb-4">🔄 线图（Line Graph）</h4>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="text-sm text-slate-700 space-y-2">
                <p className="font-semibold text-blue-700">定义</p>
                <div className="p-3 bg-white rounded border text-xs">
                  • 原图G的<strong>边</strong>变成线图L(G)的<strong>节点</strong><br/>
                  • 若两条边在G中共享节点，则在L(G)中连接
                </div>
              </div>
              <div className="text-sm text-slate-700 space-y-2">
                <p className="font-semibold text-green-700">关联矩阵关系</p>
                <div className="p-3 bg-white rounded border">
                  <div className="font-mono text-center mb-2">
                    A<sub>L</sub> = C<sup>T</sup> C - 2I
                  </div>
                  <div className="text-xs text-slate-600">
                    线图的邻接矩阵可由原图的关联矩阵计算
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
              21.3
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">度矩阵</h2>
              <p className="text-slate-500">对角矩阵，对角线元素 = 节点度数</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong>度矩阵（Degree Matrix）</strong>是一个对角矩阵，
              其对角线元素D[i][i]表示节点i的度数，非对角线元素为0。
              对于有向图，可以分别定义入度矩阵和出度矩阵。
            </p>
          </div>

          <DegreeMatrixDemo />

          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
              <h4 className="font-bold text-purple-800 mb-4">📐 度矩阵计算</h4>
              <div className="text-sm text-slate-700 space-y-3">
                <div className="p-3 bg-white rounded border">
                  <div className="font-mono text-center mb-2">
                    D = diag(A · <strong>1</strong>)
                  </div>
                  <div className="text-xs text-slate-600">
                    邻接矩阵A的行和（或列和）构成的对角矩阵
                  </div>
                </div>
                <div className="text-xs space-y-1">
                  <div>• <strong>无向图</strong>：D[i][i] = 节点i的度</div>
                  <div>• <strong>有向图</strong>：分别计算入度和出度</div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
              <h4 className="font-bold text-blue-800 mb-4">🎯 度矩阵用途</h4>
              <div className="text-sm text-slate-700 space-y-2 text-xs">
                <div>• <strong>拉普拉斯矩阵</strong>：L = D - A</div>
                <div>• <strong>归一化邻接矩阵</strong>：D<sup>-1</sup>A</div>
                <div>• <strong>随机游走</strong>：转移矩阵 = D<sup>-1</sup>A</div>
                <div>• <strong>度中心性</strong>：识别重要节点</div>
                <div>• <strong>谱方法</strong>：图信号处理</div>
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
              21.4
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">拉普拉斯矩阵</h2>
              <p className="text-slate-500">图的谱分解与聚类</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong>拉普拉斯矩阵（Laplacian Matrix）</strong>定义为度矩阵与邻接矩阵之差：
              L = D - A。它是对称半正定矩阵，编码了图的重要结构信息。
              通过<strong>谱分解</strong>（特征值分解），可以实现图聚类、社区检测等任务。
            </p>
          </div>

          <LaplacianMatrixDemo />

          <div className="mt-8 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-200">
            <h4 className="font-bold text-indigo-800 mb-4">✨ 拉普拉斯矩阵的深刻意义</h4>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white rounded-lg p-4 border">
                <div className="font-semibold text-indigo-700 mb-3">几何意义</div>
                <div className="text-sm text-slate-700 space-y-2 text-xs">
                  <div>• 离散版<strong>拉普拉斯算子</strong></div>
                  <div>• 度量函数在图上的"平滑度"</div>
                  <div>• (Lf)<sub>i</sub> = 节点值与邻居均值之差</div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 border">
                <div className="font-semibold text-purple-700 mb-3">谱性质</div>
                <div className="text-sm text-slate-700 space-y-2 text-xs">
                  <div>• 对称半正定：λ ≥ 0</div>
                  <div>• λ₁ = 0，v₁ = [1,1,...,1]</div>
                  <div>• λ₂：代数连通度（Fiedler值）</div>
                  <div>• 0特征值数 = 连通分量数</div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 border">
                <div className="font-semibold text-green-700 mb-3">应用场景</div>
                <div className="text-sm text-slate-700 space-y-2 text-xs">
                  <div>• <strong>谱聚类</strong>：社区检测</div>
                  <div>• <strong>图分割</strong>：最小割</div>
                  <div>• <strong>图嵌入</strong>：Laplacian Eigenmaps</div>
                  <div>• <strong>图信号处理</strong>：滤波平滑</div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
            <h4 className="font-bold text-green-800 mb-4">🎯 谱聚类：从拉普拉斯到社区发现</h4>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                {[
                  { step: '1', text: '构建拉普拉斯矩阵 L = D - A' },
                  { step: '2', text: '谱分解：L = VΛV^T' },
                  { step: '3', text: '取第二特征向量（Fiedler向量）' },
                  { step: '4', text: '按符号分割：v₂ > 0和v₂ ≤ 0' },
                ].map(({ step, text }) => (
                  <div key={step} className="flex-1 p-3 bg-white rounded border">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-6 h-6 rounded-full bg-green-500 text-white flex items-center justify-center text-xs font-bold">
                        {step}
                      </div>
                    </div>
                    <div className="text-xs text-slate-700">{text}</div>
                  </div>
                ))}
              </div>
              <div className="p-4 bg-white rounded border">
                <div className="font-semibold text-green-700 mb-2">为什么使用第二特征向量？</div>
                <div className="text-sm text-slate-700">
                  第一特征向量v₁ = [1,1,...,1]无法区分节点。
                  第二特征向量v₂（对应第二小特征值λ₂）给出了<strong>最优的二分割</strong>，
                  最小化割边数同时保持簇的平衡。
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
          <div className="bg-gradient-to-br from-slate-50 to-orange-50 rounded-2xl p-8 border border-slate-200">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">本章小结</h2>
            
            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                本章介绍了图的三种重要矩阵表示：
                <strong>关联矩阵</strong>（节点-边关系）、
                <strong>度矩阵</strong>（节点度数）、
                <strong>拉普拉斯矩阵</strong>（谱性质）。
                这些矩阵是图论与线性代数的桥梁，为图分析提供了强大的数学工具。
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-800 mb-4">📊 三种矩阵对比</h3>
                <div className="space-y-3 text-sm">
                  <div className="p-3 bg-orange-50 rounded border border-orange-200">
                    <div className="font-semibold text-orange-700 mb-1">关联矩阵 C</div>
                    <div className="text-xs text-slate-600">
                      • V × E（节点 × 边）<br/>
                      • 无向图：0/1，有向图：-1/0/+1<br/>
                      • 描述节点-边关系
                    </div>
                  </div>
                  
                  <div className="p-3 bg-green-50 rounded border border-green-200">
                    <div className="font-semibold text-green-700 mb-1">度矩阵 D</div>
                    <div className="text-xs text-slate-600">
                      • V × V（对角矩阵）<br/>
                      • D[i][i] = 节点i的度<br/>
                      • 非对角线元素=0
                    </div>
                  </div>
                  
                  <div className="p-3 bg-purple-50 rounded border border-purple-200">
                    <div className="font-semibold text-purple-700 mb-1">拉普拉斯矩阵 L</div>
                    <div className="text-xs text-slate-600">
                      • V × V（对称矩阵）<br/>
                      • L = D - A<br/>
                      • 编码图的谱性质
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-800 mb-4">🎯 核心应用</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-3">
                    <span className="text-orange-600 font-bold text-xl">1</span>
                    <div>
                      <div className="font-semibold">网络流分析</div>
                      <div className="text-xs text-slate-500">
                        关联矩阵用于建模流量守恒
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <span className="text-green-600 font-bold text-xl">2</span>
                    <div>
                      <div className="font-semibold">中心性分析</div>
                      <div className="text-xs text-slate-500">
                        度矩阵识别重要节点（hub）
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <span className="text-purple-600 font-bold text-xl">3</span>
                    <div>
                      <div className="font-semibold">谱聚类</div>
                      <div className="text-xs text-slate-500">
                        拉普拉斯谱分解实现社区检测
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <span className="text-blue-600 font-bold text-xl">4</span>
                    <div>
                      <div className="font-semibold">图信号处理</div>
                      <div className="text-xs text-slate-500">
                        拉普拉斯算子用于图上的滤波
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl p-6 border border-purple-200">
              <h3 className="font-bold text-purple-900 mb-4 text-center text-xl">
                ✨ 图论 + 线性代数 = 强大的分析工具 ✨
              </h3>
              <div className="text-slate-800 space-y-2 text-center">
                <p className="text-lg">邻接矩阵只是起点</p>
                <p className="text-lg">关联、度、拉普拉斯矩阵揭示更深层的结构</p>
                <p className="text-lg font-semibold text-purple-700 mt-4">
                  谱方法：将图问题转化为线性代数问题
                </p>
              </div>
            </div>
          </div>
        </section>

        <div className="mt-12 flex justify-between items-center">
          <Link 
            href="/book6/ch20" 
            className="px-6 py-3 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg font-semibold transition-colors"
          >
            ← 上一章：转移矩阵
          </Link>
          <Link 
            href="/book6" 
            className="px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white rounded-lg font-semibold transition-colors"
          >
            返回目录
          </Link>
        </div>
      </main>
    </div>
  );
}
