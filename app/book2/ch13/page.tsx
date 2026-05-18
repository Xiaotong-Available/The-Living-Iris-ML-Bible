import Link from 'next/link';
import ScatterPlot3DExplorer from '@/components/book2/ScatterPlot3DExplorer';
import AdvancedScatter3DVisualizer from '@/components/book2/AdvancedScatter3DVisualizer';
import TrivariateDistributionVisualizer from '@/components/book2/TrivariateDistributionVisualizer';
import DistributionAnimator from '@/components/book2/DistributionAnimator';

export default function Chapter13() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book2" className="text-indigo-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 2目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">第13章</span>
          </div>
          <h1 className="text-5xl font-bold mb-4">三维可视化</h1>
          <p className="text-2xl text-indigo-100 mb-2">3D Visualization · 探索三维数据空间</p>
          <p className="text-indigo-200">从三维散点图到概率分布，掌握5种立体可视化技法</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <Link href="/book2/ch12" className="text-indigo-600 hover:text-indigo-800 flex items-center gap-2 font-semibold">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch12 Patches几何图形</span>
          </Link>
          <Link href="/book2/ch14" className="text-indigo-600 hover:text-indigo-800 flex items-center gap-2 font-semibold">
            <span>Ch14 下一章</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border-l-4 border-indigo-500 p-6 mb-12 rounded-r-lg">
          <h2 className="text-2xl font-bold text-indigo-900 mb-3">🎲 章节概览</h2>
          <p className="text-indigo-800 leading-relaxed mb-4">
            三维可视化是数据科学和统计学习中的重要工具，能够展示三个或更多维度的数据关系。
            本章系统讲解三维散点图、多项式分布、多元高斯分布、Dirichlet分布等5种三维可视化技法。
            通过立体视角观察数据，揭示隐藏在高维空间中的模式和结构。
            特别是在概率论和贝叶斯统计中，三维可视化是理解多元分布的关键手段。
          </p>
          <div className="grid md:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="text-2xl mb-2">📊</div>
              <div className="font-semibold text-indigo-900">三维散点图</div>
              <div className="text-sm text-indigo-700">3D空间数据可视化</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="text-2xl mb-2">🎲</div>
              <div className="font-semibold text-indigo-900">多项式分布</div>
              <div className="text-sm text-indigo-700">离散概率可视化</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="text-2xl mb-2">🔔</div>
              <div className="font-semibold text-indigo-900">多元高斯</div>
              <div className="text-sm text-indigo-700">连续概率密度</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="text-2xl mb-2">🎨</div>
              <div className="font-semibold text-indigo-900">Dirichlet分布</div>
              <div className="text-sm text-indigo-700">单纯形上的分布</div>
            </div>
          </div>
        </div>

        {/* 13.1 三维散点 */}
        <section className="mb-12">
          <div className="bg-white rounded-xl border-2 border-indigo-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                13.1
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-slate-800">三维散点</h3>
                <p className="text-slate-600">scatter3D 在三维空间中展示数据点</p>
              </div>
            </div>

            <div className="mt-4 p-4 bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg border-l-4 border-indigo-500">
              <p className="text-indigo-900 text-sm mb-2">
                <strong>📊 各种样式的三维散点</strong>
              </p>
              <ul className="text-indigo-800 text-sm space-y-1">
                <li>• <strong>基本三维散点图</strong>：使用scatter3D可视化鸢尾花数据（图1）</li>
                <li>• <strong>在不同平面上的投影</strong>：z=1平面、x₂=5平面、x₁=8平面投影（图2-3）</li>
                <li>• <strong>绘制三维散点图</strong>：使用zdir参数控制投影方向</li>
              </ul>
            </div>
            
            <div className="mt-6">
              <ScatterPlot3DExplorer />
            </div>
          </div>
        </section>

        {/* 13.2 展示更多特征 */}
        <section className="mb-12">
          <div className="bg-white rounded-xl border-2 border-purple-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                13.2
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-slate-800">展示更多特征</h3>
                <p className="text-slate-600">通过散点大小、颜色和标记样式可视化多维特征</p>
              </div>
            </div>

            <div className="mt-4 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border-l-4 border-purple-500">
              <p className="text-purple-900 text-sm mb-2">
                <strong>🎨 Matplotlib 更多特征展示</strong>
              </p>
              <ul className="text-purple-800 text-sm space-y-1">
                <li>• <strong>散点大小</strong>：用散点大小可视化鸢尾花类度（图4）</li>
                <li>• <strong>用颜色区分类别</strong>：用颜色可视化鸢尾花类别（图5-6）</li>
                <li>• <strong>同时可视化差尾花类美别</strong>：结合颜色和分标记样式</li>
                <li>• <strong>用连续颜色映射</strong>：rainbow colormap 展示类型度（图7-8）</li>
                <li>• <strong>用标记区类别展示特征</strong>：不同标记符号区分类别</li>
              </ul>
            </div>

            <div className="mt-6">
              <AdvancedScatter3DVisualizer />
            </div>
          </div>
        </section>

        {/* 13.3 可视化三元概率分布 */}
        <section className="mb-12">
          <div className="bg-white rounded-xl border-2 border-violet-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-violet-500 to-violet-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                13.3
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-slate-800">可视化三元概率分布</h3>
                <p className="text-slate-600">多项分布与三元高斯分布的可视化方法</p>
              </div>
            </div>

            <div className="mt-4 p-4 bg-gradient-to-r from-violet-50 to-purple-50 rounded-lg border-l-4 border-violet-500">
              <p className="text-violet-900 text-sm mb-2">
                <strong>📊 至此，多种可视化技法</strong>
              </p>
              <ul className="text-violet-800 text-sm space-y-1">
                <li>• <strong>多项分布</strong>：用三维散点可视化多项分布（图15）</li>
                <li>• <strong>高斯分布</strong>：三种不同方向切豆腐（图10），分层散点图或切片可视化三元高斯分布（图16）</li>
                <li>• <strong>标准化数据的椭圆等高线</strong>：等高线为马氏距离（图11）</li>
                <li>• <strong>马氏距离</strong>：计算单一点马氏距离平方（图12-14），对一组坐标点的元素矩阵运算过程</li>
              </ul>
            </div>

            <div className="mt-6">
              <TrivariateDistributionVisualizer />
            </div>
          </div>
        </section>

        {/* 13.4 Dirichlet分布概率密度 */}
        <section className="mb-12">
          <div className="bg-white rounded-xl border-2 border-fuchsia-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-fuchsia-500 to-fuchsia-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                13.4
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-slate-800">Dirichlet分布概率密度</h3>
                <p className="text-slate-600">单纯形上的Dirichlet分布可视化</p>
              </div>
            </div>
          </div>
        </section>

        {/* 13.5 Dirichlet分布随机数 */}
        <section className="mb-12">
          <div className="bg-white rounded-xl border-2 border-pink-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-pink-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                13.5
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-slate-800">Dirichlet分布随机数</h3>
                <p className="text-slate-600">Dirichlet分布随机采样可视化</p>
              </div>
            </div>
            
            <div className="mt-6">
              <DistributionAnimator />
            </div>
          </div>
        </section>

        {/* 章节总结 */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-slate-50 to-slate-100 border border-slate-200 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">📚 章节总结</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <h3 className="font-semibold text-slate-800 mb-2">三维绘图基础</h3>
                <ul className="space-y-1 text-slate-700 text-sm">
                  <li>✓ <strong>scatter3D</strong>：三维散点图</li>
                  <li>✓ <strong>plot_surface</strong>：三维曲面</li>
                  <li>✓ <strong>视角控制</strong>：elev、azim参数</li>
                  <li>✓ <strong>颜色映射</strong>：cmap编码</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-slate-800 mb-2">概率分布可视化</h3>
                <ul className="space-y-1 text-slate-700 text-sm">
                  <li>✓ <strong>多项式分布</strong>：离散概率</li>
                  <li>✓ <strong>多元高斯</strong>：连续概率密度</li>
                  <li>✓ <strong>Dirichlet</strong>：单纯形分布</li>
                  <li>✓ <strong>等高线</strong>：投影到平面</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-slate-800 mb-2">应用场景</h3>
                <ul className="space-y-1 text-slate-700 text-sm">
                  <li>✓ <strong>多元统计</strong>：理解多维分布</li>
                  <li>✓ <strong>机器学习</strong>：特征空间可视化</li>
                  <li>✓ <strong>贝叶斯</strong>：先验后验分布</li>
                  <li>✓ <strong>主题模型</strong>：LDA可视化</li>
                </ul>
              </div>
            </div>
            <div className="mt-6 p-4 bg-indigo-50 rounded-lg border-l-4 border-indigo-500">
              <p className="text-indigo-900 text-sm">
                <strong>💡 核心洞察</strong>：
                三维可视化突破了平面的限制，让我们能够观察高维数据的真实结构。
                在概率论中，多元分布的概率密度曲面直观展示了不同变量组合的可能性。
                Dirichlet分布是单纯形上的分布，广泛应用于主题模型（如LDA）和贝叶斯统计。
                通过旋转、缩放等交互操作，可以从不同角度观察数据，发现隐藏的模式。
              </p>
            </div>
          </div>
        </section>

        {/* 核心概念 */}
        <section className="mb-12">
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">🎓</span>
              核心概念解析
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="p-4 bg-indigo-50 rounded-lg">
                  <h4 className="font-semibold text-indigo-900 mb-2">三维坐标系</h4>
                  <div className="text-sm text-indigo-800 space-y-1">
                    <div>• x轴：水平方向（左右）</div>
                    <div>• y轴：深度方向（前后）</div>
                    <div>• z轴：垂直方向（上下）</div>
                    <div>• 右手坐标系：拇指x、食指y、中指z</div>
                  </div>
                </div>

                <div className="p-4 bg-purple-50 rounded-lg">
                  <h4 className="font-semibold text-purple-900 mb-2">多项式分布</h4>
                  <div className="text-sm text-purple-800 space-y-1">
                    <div>• 二项分布的推广（k个类别）</div>
                    <div>• P(X₁=n₁, X₂=n₂, ..., Xₖ=nₖ)</div>
                    <div>• 约束条件：Σnᵢ = n</div>
                    <div>• 应用：骰子投掷、文本分类</div>
                  </div>
                </div>

                <div className="p-4 bg-violet-50 rounded-lg">
                  <h4 className="font-semibold text-violet-900 mb-2">多元高斯分布</h4>
                  <div className="text-sm text-violet-800 space-y-1">
                    <div>• μ：均值向量</div>
                    <div>• Σ：协方差矩阵</div>
                    <div>• 概率密度：钟形曲面</div>
                    <div>• 等高线：椭圆或圆</div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="p-4 bg-fuchsia-50 rounded-lg">
                  <h4 className="font-semibold text-fuchsia-900 mb-2">Dirichlet分布</h4>
                  <div className="text-sm text-fuchsia-800 space-y-1">
                    <div>• 参数：α = (α₁, α₂, ..., αₖ)</div>
                    <div>• 定义域：单纯形 Σxᵢ = 1, xᵢ ≥ 0</div>
                    <div>• 多项分布的共轭先验</div>
                    <div>• LDA主题模型的核心</div>
                  </div>
                </div>

                <div className="p-4 bg-blue-50 rounded-lg">
                  <h4 className="font-semibold text-blue-900 mb-2">视角控制</h4>
                  <div className="text-sm text-blue-800 space-y-1">
                    <div>• <strong>elev</strong>：仰角（垂直旋转）</div>
                    <div>• <strong>azim</strong>：方位角（水平旋转）</div>
                    <div>• <strong>dist</strong>：距离（缩放）</div>
                    <div>• 交互：鼠标拖动旋转</div>
                  </div>
                </div>

                <div className="p-4 bg-green-50 rounded-lg">
                  <h4 className="font-semibold text-green-900 mb-2">单纯形（Simplex）</h4>
                  <div className="text-sm text-green-800 space-y-1">
                    <div>• 2维单纯形：三角形边界</div>
                    <div>• 3维单纯形：四面体</div>
                    <div>• 概率单纯形：Σpᵢ = 1</div>
                    <div>• 三元图：展示三组分数据</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 关键函数速查 */}
        <section className="mb-12">
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">💻</span>
              关键函数速查表
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="space-y-3">
                <h4 className="font-semibold text-slate-700">三维绘图</h4>
                <div className="space-y-2 text-xs">
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    from mpl_toolkits.mplot3d import Axes3D
                  </div>
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    ax = fig.add_subplot(111, projection=&apos;3d&apos;)
                  </div>
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    ax.scatter3D(x, y, z)
                  </div>
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    ax.plot_surface(X, Y, Z)
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <h4 className="font-semibold text-slate-700">概率分布</h4>
                <div className="space-y-2 text-xs">
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    scipy.stats.multinomial
                  </div>
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    scipy.stats.multivariate_normal
                  </div>
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    scipy.stats.dirichlet
                  </div>
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    .pdf() / .rvs()
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <h4 className="font-semibold text-slate-700">视角与样式</h4>
                <div className="space-y-2 text-xs">
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    ax.view_init(elev=30, azim=45)
                  </div>
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    ax.set_xlabel(&apos;X&apos;)
                  </div>
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    cmap=&apos;viridis&apos;
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 数学公式 */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-xl p-6">
            <h2 className="text-xl font-bold text-slate-800 mb-4">📐 核心数学公式</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 bg-white rounded-lg">
                <div className="font-semibold text-slate-800 mb-2">多元高斯分布</div>
                <div className="text-xs text-slate-600 bg-slate-50 p-3 rounded font-mono">
                  f(x) = (2π)^(-k/2) |Σ|^(-1/2) 
                  <br/>
                  × exp(-1/2 (x-μ)ᵀ Σ⁻¹ (x-μ))
                </div>
                <div className="text-xs text-slate-600 mt-2">
                  μ: 均值向量, Σ: 协方差矩阵
                </div>
              </div>

              <div className="p-4 bg-white rounded-lg">
                <div className="font-semibold text-slate-800 mb-2">Dirichlet分布</div>
                <div className="text-xs text-slate-600 bg-slate-50 p-3 rounded font-mono">
                  f(x₁,...,xₖ) = Γ(Σαᵢ) / ∏Γ(αᵢ)
                  <br/>
                  × ∏xᵢ^(αᵢ-1)
                </div>
                <div className="text-xs text-slate-600 mt-2">
                  约束: Σxᵢ = 1, xᵢ ≥ 0
                </div>
              </div>

              <div className="p-4 bg-white rounded-lg">
                <div className="font-semibold text-slate-800 mb-2">多项式分布</div>
                <div className="text-xs text-slate-600 bg-slate-50 p-3 rounded font-mono">
                  P(X₁=n₁,...,Xₖ=nₖ) 
                  <br/>
                  = n! / (n₁!...nₖ!) × ∏pᵢ^nᵢ
                </div>
                <div className="text-xs text-slate-600 mt-2">
                  约束: Σnᵢ = n, Σpᵢ = 1
                </div>
              </div>

              <div className="p-4 bg-white rounded-lg">
                <div className="font-semibold text-slate-800 mb-2">单纯形</div>
                <div className="text-xs text-slate-600 bg-slate-50 p-3 rounded font-mono">
                  Δₖ = {'{x ∈ ℝᵏ⁺¹ : Σxᵢ = 1, xᵢ ≥ 0}'}
                </div>
                <div className="text-xs text-slate-600 mt-2">
                  k维单纯形
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Python代码文件 */}
        <section className="mb-12">
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">📂</span>
              Python代码文件
            </h2>
            <p className="text-slate-600 text-sm mb-3">
              本章内容对应以下Jupyter Notebook代码文件：
            </p>
            <div className="grid md:grid-cols-2 gap-2 text-sm">
              {Array.from({ length: 5 }, (_, i) => i + 1).map(num => (
                <div key={num} className="flex items-center gap-2 text-slate-700">
                  <code className="bg-slate-100 px-2 py-1 rounded text-xs">
                    BK_2_Ch13_{num.toString().padStart(2, '0')}.ipynb
                  </code>
                  <span>小节 13.{num}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 p-3 bg-indigo-50 rounded text-sm text-indigo-800">
              📁 代码位置：<code className="bg-indigo-100 px-1 rounded">books/Book2_Beauty-of-Data-Visualization/Book2_Ch13_Python_Codes/</code>
            </div>
          </div>
        </section>

        {/* 延伸阅读 */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-xl p-6">
            <h2 className="text-xl font-bold text-slate-800 mb-4">📖 延伸阅读</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <h4 className="font-semibold text-amber-900">理论基础</h4>
                <ul className="text-sm text-amber-800 space-y-1">
                  <li>• 多元统计：协方差矩阵、马氏距离</li>
                  <li>• 概率论：多元分布、条件分布、边缘分布</li>
                  <li>• 贝叶斯统计：共轭先验、后验更新</li>
                  <li>• 线性代数：特征值分解、正定矩阵</li>
                </ul>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-amber-900">实际应用</h4>
                <ul className="text-sm text-amber-800 space-y-1">
                  <li>• 主题模型：LDA（Latent Dirichlet Allocation）</li>
                  <li>• 聚类分析：高斯混合模型（GMM）</li>
                  <li>• 降维可视化：PCA、t-SNE的三维展示</li>
                  <li>• 地球科学：三维地质数据可视化</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <footer className="mt-16 text-center text-slate-500 text-sm border-t pt-8">
          <p>Book 2: 可视之美 | Chapter 13: 三维可视化</p>
          <p className="mt-1 text-slate-400 italic">&quot;In mathematics you don&apos;t understand things. You just get used to them.&quot; — John von Neumann</p>
        </footer>
      </main>
    </div>
  );
}
