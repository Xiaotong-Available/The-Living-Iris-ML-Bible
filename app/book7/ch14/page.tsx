'use client';
import Link from 'next/link';
import dynamic from 'next/dynamic';

const IrisDataExplorerV2 = dynamic(() => import('@/components/book7/IrisDataExplorerV2'), { ssr: false });
const PCADecompositionAnimator = dynamic(() => import('@/components/book7/PCADecompositionAnimator'), { ssr: false });
const PCAProjectionExplorer = dynamic(() => import('@/components/book7/PCAProjectionExplorer'), { ssr: false });
const PCAReconstructionExplorer = dynamic(() => import('@/components/book7/PCAReconstructionExplorer'), { ssr: false });
const BiplotExplorer = dynamic(() => import('@/components/book7/BiplotExplorer'), { ssr: false });
const ScreePlotExplorer = dynamic(() => import('@/components/book7/ScreePlotExplorer'), { ssr: false });

export default function Chapter14() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book7" className="text-blue-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl font-bold mb-4">Chapter 14: 主成分分析</h1>
          <p className="text-xl text-blue-100">PCA</p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center">
          <Link href="/book7/ch13" className="text-blue-600 hover:text-blue-800 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>上一章</span>
          </Link>
          <Link href="/book7/ch15" className="text-blue-600 hover:text-blue-800 flex items-center gap-2">
            <span>下一章</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        <article className="prose prose-slate prose-lg max-w-none">
          <div className="bg-blue-50 border-l-4 border-blue-500 p-6 mb-8 rounded-r-lg">
            <p className="text-blue-900 font-semibold mb-2">📖 本章概要</p>
            <p className="text-blue-800 text-base">
              <strong>主成分分析(PCA)</strong>是数据降维的重要方法，由Karl Pearson于1901年提出。
              通过<strong>线性变换</strong>，PCA将原始多维数据投影到新的正交坐标系，
              提取数据中的<strong>最大方差成分</strong>。本章介绍PCA的几何视角、特征值分解、
              主成分构造、双标图和陡坡图等核心概念。
            </p>
          </div>

          {/* 14.1-14.2 几何视角与原始数据 */}
          <section className="mb-16">
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-700 rounded-xl font-bold text-lg">
                14.1-14.2
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">几何视角与原始数据分析</h2>
                <p className="text-slate-500">投影方向 • 统计量 • 协方差 • 相关性</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                <strong>14.1节</strong>从几何视角理解PCA，通过16个不同方向的投影寻找最大方差方向。
                <strong>14.2节</strong>对鸢尾花原始数据进行统计分析，包括数据矩阵、均值、标准差、协方差矩阵和相关性系数矩阵。
              </p>
            </div>

            <IrisDataExplorerV2 />
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 14.3-14.4 特征值分解与主成分构造 */}
          <section className="mb-16">
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
                14.3-14.4
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">特征值分解与主成分构造</h2>
                <p className="text-slate-500">特征值矩阵 • 特征向量 • 线性组合 • 正交性</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                <strong>14.3节</strong>对协方差矩阵Σ进行特征值分解，得到特征值矩阵Λ（对角矩阵）和特征向量矩阵V（正交矩阵）。
                <strong>14.4节</strong>解释主成分vᵢ是原始特征[x₁,x₂,x₃,x₄]的<strong>线性组合</strong>，
                并通过动画展示权重如何从原始特征流向主成分。
              </p>
            </div>

            <PCADecompositionAnimator />
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 14.5 投影结果 */}
          <section className="mb-16">
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-indigo-100 text-indigo-700 rounded-xl font-bold text-lg">
                14.5
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">投影结果分析</h2>
                <p className="text-slate-500">转换数据 • 统计量 • KDE分布 • 协方差矩阵 • Pairplot</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                <strong>14.5节</strong>展示原始数据X通过特征向量矩阵V投影到主成分空间，得到转换数据Z。
                分析转换数据的统计量（均值、标准差、方差）、KDE分布、协方差矩阵和成对特征分析图。
                关键发现：转换数据的协方差矩阵是<strong>对角矩阵</strong>，主成分之间<strong>线性无关</strong>。
              </p>
            </div>

            <PCAProjectionExplorer />
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 14.6 数据还原 */}
          <section className="mb-16">
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-green-100 text-green-700 rounded-xl font-bold text-lg">
                14.6
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">数据还原与重构误差</h2>
                <p className="text-slate-500">降维 • 还原 • 误差分析</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                <strong>14.6节</strong>展示如何通过降维后的主成分数据Z还原原始数据X̂。
                公式18：<strong>E_ε = X - X̂</strong> 计算重构误差。
                通过选择保留不同数量的主成分（1-4个），观察重构质量和误差分布。
                主成分越多，重构越精确，但降维效果越差。
              </p>
            </div>

            <PCAReconstructionExplorer />
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 14.7 双标图 */}
          <section className="mb-16">
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-700 rounded-xl font-bold text-lg">
                14.7
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">双标图</h2>
                <p className="text-slate-500">特征投影 • 相关性分析 • 标准化对比</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                <strong>14.7节</strong>的双标图将原始特征向量投影到主成分平面（图30-36）。
                通过向量间的<strong>夹角</strong>判断特征相关性：夹角小表示正相关，夹角接近180°表示负相关，接近90°表示不相关。
                可以选择任意PC对，对比原始数据PCA与标准化数据PCA的差异，
                并叠加150个数据点的散点图观察分类效果。
              </p>
            </div>

            <BiplotExplorer />
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 14.8 陡坡图 */}
          <section className="mb-16">
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-green-100 text-green-700 rounded-xl font-bold text-lg">
                14.8
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">陡坡图</h2>
                <p className="text-slate-500">方差贡献 • 累计解释 • 主成分选择</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                <strong>14.8节</strong>的陡坡图展示各主成分的<strong>方差贡献百分比</strong>和<strong>累计解释方差</strong>。
                第一个主成分通常贡献最大，后续主成分贡献递减。
                根据陡坡图可以决定保留多少个主成分：通常保留累计解释80-90%方差的主成分即可。
              </p>
            </div>

            <ScreePlotExplorer />
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 章节概要 */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">章节详解</h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 border-2 border-indigo-200">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">🎯</span>
                  <h3 className="text-lg font-bold text-indigo-900">14.1-14.2 几何视角与原始数据</h3>
                </div>
                <ul className="text-sm text-indigo-800 space-y-2">
                  <li>• 将数据投影到不同方向，寻找<strong>最大方差方向</strong></li>
                  <li>• 鸢尾花数据：150个样本，4个特征(x₁, x₂, x₃, x₄)</li>
                  <li>• 计算均值μ、标准差σ、协方差矩阵Σ、相关系数矩阵ρ</li>
                  <li>• 数据可视化：热图、KDE分布、成对特征分析图</li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-200">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">🔢</span>
                  <h3 className="text-lg font-bold text-purple-900">14.3 特征值分解</h3>
                </div>
                <ul className="text-sm text-purple-800 space-y-2">
                  <li>• 对协方差矩阵Σ进行特征值分解：Σ = VΛV<sup>T</sup></li>
                  <li>• 特征值λ₁=4.228, λ₂=0.242, λ₃=0.078, λ₄=0.023</li>
                  <li>• 特征向量矩阵V的列向量为主成分方向</li>
                  <li>• V是正交矩阵：VV<sup>T</sup> = I</li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border-2 border-blue-200">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">🧮</span>
                  <h3 className="text-lg font-bold text-blue-900">14.4-14.5 主成分构造与投影</h3>
                </div>
                <ul className="text-sm text-blue-800 space-y-2">
                  <li>• 每个主成分vᵢ是原始特征[x₁,x₂,x₃,x₄]的<strong>线性组合</strong></li>
                  <li>• PC1 = 0.361x₁ - 0.084x₂ + 0.856x₃ + 0.358x₄</li>
                  <li>• 投影结果：Z = XV，得到新特征矩阵</li>
                  <li>• 新特征之间<strong>正交</strong>（相关系数为0）</li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-200">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">📊</span>
                  <h3 className="text-lg font-bold text-green-900">14.6-14.8 还原、双标图与陡坡图</h3>
                </div>
                <ul className="text-sm text-green-800 space-y-2">
                  <li>• 数据还原：X̂ = ZV<sup>T</sup>，计算重构误差</li>
                  <li>• <strong>双标图</strong>：特征向量投影，夹角小表示高相关性</li>
                  <li>• <strong>陡坡图</strong>：展示各PC的方差贡献和累计解释方差</li>
                  <li>• 降维决策：保留累计解释80%-90%方差的主成分</li>
                </ul>
              </div>
            </div>
          </section>

          {/* 关键公式 */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">关键公式</h2>
            
            <div className="space-y-4">
              <div className="bg-slate-50 rounded-xl p-6 border-l-4 border-indigo-500">
                <div className="font-semibold text-slate-800 mb-2">协方差矩阵</div>
                <div className="font-mono text-slate-700">Σ = (1/(n-1)) × X<sup>T</sup>X</div>
                <div className="text-sm text-slate-600 mt-2">其中X为中心化后的数据矩阵</div>
              </div>

              <div className="bg-slate-50 rounded-xl p-6 border-l-4 border-purple-500">
                <div className="font-semibold text-slate-800 mb-2">特征值分解</div>
                <div className="font-mono text-slate-700">Σ = VΛV<sup>T</sup></div>
                <div className="text-sm text-slate-600 mt-2">V为特征向量矩阵（主成分），Λ为特征值矩阵（对角矩阵）</div>
              </div>

              <div className="bg-slate-50 rounded-xl p-6 border-l-4 border-blue-500">
                <div className="font-semibold text-slate-800 mb-2">降维投影</div>
                <div className="font-mono text-slate-700">Z = XV</div>
                <div className="text-sm text-slate-600 mt-2">X: n×D原始数据，V: D×p主成分，Z: n×p降维数据</div>
              </div>

              <div className="bg-slate-50 rounded-xl p-6 border-l-4 border-green-500">
                <div className="font-semibold text-slate-800 mb-2">方差贡献比例</div>
                <div className="font-mono text-slate-700">λⱼ / Σλᵢ × 100%</div>
                <div className="text-sm text-slate-600 mt-2">第j个主成分对总方差的贡献百分比</div>
              </div>
            </div>
          </section>

          {/* 实践建议 */}
          <div className="mt-12 bg-amber-50 border-l-4 border-amber-500 p-6 rounded-r-lg">
            <p className="text-amber-900 font-semibold mb-2">💡 PCA实践建议</p>
            <div className="text-sm text-amber-800 space-y-2">
              <div>• <strong>数据预处理</strong>：中心化（去均值）是必须的，标准化视情况而定</div>
              <div>• <strong>主成分选择</strong>：保留累计解释80%-90%方差的主成分，或根据业务需求</div>
              <div>• <strong>双标图解读</strong>：夹角小表示特征高度相关，可考虑合并或删除</div>
              <div>• <strong>应用场景</strong>：数据可视化、特征提取、降维、去噪、数据压缩</div>
              <div>• <strong>sklearn实现</strong>：使用sklearn.decomposition.PCA()进行PCA分析</div>
            </div>
          </div>
        </article>

        <nav className="mt-12 pt-8 border-t flex justify-between items-center">
          <Link href="/book7/ch13" className="px-6 py-3 bg-slate-200 hover:bg-slate-300 rounded-lg font-semibold text-slate-700">
            上一章
          </Link>
          <Link href="/book7/ch15" className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold">
            下一章
          </Link>
        </nav>
      </main>
    </div>
  );
}
