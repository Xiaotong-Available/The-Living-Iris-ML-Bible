import Link from 'next/link';
import SurfaceMappingLab from '@/components/book2/SurfaceMappingLab';
import MembraneOscillationAnimator from '@/components/book2/MembraneOscillationAnimator';
import MeshDensityComparator from '@/components/book2/MeshDensityComparator';
import DirichletDistributionVisualizer from '@/components/book2/DirichletDistributionVisualizer';
import CrossSectionVisualizer from '@/components/book2/CrossSectionVisualizer';

export default function Chapter15() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-violet-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book2" className="text-violet-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 2目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">第15章</span>
          </div>
          <h1 className="text-5xl font-bold mb-4">三维曲面进阶</h1>
          <p className="text-2xl text-violet-100 mb-2">Advanced 3D Surface · 网格曲面、填充与动画</p>
          <p className="text-violet-200">从网格曲面到薄膜振荡，掌握7种高级三维可视化技法</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <Link href="/book2/ch14" className="text-violet-600 hover:text-violet-800 flex items-center gap-2 font-semibold">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch14 三维曲面</span>
          </Link>
          <Link href="/book2/ch16" className="text-violet-600 hover:text-violet-800 flex items-center gap-2 font-semibold">
            <span>Ch16 下一章</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        <div className="bg-gradient-to-r from-violet-50 to-purple-50 border-l-4 border-violet-500 p-6 mb-12 rounded-r-lg">
          <h2 className="text-2xl font-bold text-violet-900 mb-3">🎨 章节概览</h2>
          <p className="text-violet-800 leading-relaxed mb-4">
            三维曲面进阶技术是Ch14的延续和深化，系统讲解网格曲面、高维数据映射、Dirichlet分布可视化、
            填充平面、剖面线、曲线下填充、物理振荡模拟等7种高级技法。
            本章重点在于将复杂的数学概念和物理现象通过三维曲面直观展示，
            特别是第四维数据映射到三维空间、剖面线分析、以及圆形薄膜振荡等高级应用。
          </p>
          <div className="grid md:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="text-2xl mb-2">🕸️</div>
              <div className="font-semibold text-violet-900">网格曲面</div>
              <div className="text-sm text-violet-700">plot_surface技法</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="text-2xl mb-2">🌈</div>
              <div className="font-semibold text-violet-900">高维映射</div>
              <div className="text-sm text-violet-700">第四维到颜色</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="text-2xl mb-2">✂️</div>
              <div className="font-semibold text-violet-900">剖面分析</div>
              <div className="text-sm text-violet-700">切片可视化</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="text-2xl mb-2">〰️</div>
              <div className="font-semibold text-violet-900">振荡模拟</div>
              <div className="text-sm text-violet-700">物理现象</div>
            </div>
          </div>
        </div>

        {/* 15.1 绘制网格曲面 */}
        <section className="mb-12">
          <div className="bg-white rounded-xl border-2 border-violet-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-violet-500 to-violet-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                15.1
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-slate-800">绘制网格曲面</h3>
                <p className="text-slate-600">plot_surface 绘制精细的网格曲面</p>
              </div>
            </div>
            <div className="mb-4 p-3 bg-violet-50 rounded text-sm text-violet-900">
              Python代码：<code className="bg-white px-2 py-1 rounded">BK_2_Ch15_1.ipynb</code>
            </div>
            
            {/* 交互组件：网格密度对比器 */}
            <div className="mt-6">
              <MeshDensityComparator />
            </div>
          </div>
        </section>

        {/* 15.2 将第四维数据映射到三维网格曲面 */}
        <section className="mb-12">
          <div className="bg-white rounded-xl border-2 border-purple-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                15.2
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-slate-800">将第四维数据映射到三维网格曲面</h3>
                <p className="text-slate-600">用颜色编码第四维度信息</p>
              </div>
            </div>
            <div className="mb-4 p-3 bg-purple-50 rounded text-sm text-purple-900">
              Python代码：<code className="bg-white px-2 py-1 rounded">BK_2_Ch15_2.ipynb</code>
            </div>
            
            {/* 交互组件：曲面映射实验室 */}
            <div className="mt-6">
              <SurfaceMappingLab />
            </div>
          </div>
        </section>

        {/* 15.3 可视化Dirichlet分布 */}
        <section className="mb-12">
          <div className="bg-white rounded-xl border-2 border-fuchsia-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-fuchsia-500 to-fuchsia-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                15.3
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-slate-800">可视化 Dirichlet 分布</h3>
                <p className="text-slate-600">在单纯形上展示Dirichlet概率密度</p>
              </div>
            </div>
            <div className="mb-4 p-3 bg-fuchsia-50 rounded text-sm text-fuchsia-900">
              Python代码：<code className="bg-white px-2 py-1 rounded">Bk_2_Ch15_3.ipynb</code>
            </div>
            
            {/* 交互组件：Dirichlet分布可视化器 */}
            <div className="mt-6">
              <DirichletDistributionVisualizer />
            </div>
          </div>
        </section>

        {/* 15.4 绘制填充平面 */}
        <section className="mb-12">
          <div className="bg-white rounded-xl border-2 border-pink-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-pink-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                15.4
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-slate-800">绘制填充平面</h3>
                <p className="text-slate-600">用平面分割三维空间</p>
              </div>
            </div>
            <div className="p-3 bg-pink-50 rounded text-sm text-pink-900">
              Python代码：<code className="bg-white px-2 py-1 rounded">BK_2_Ch15_4.ipynb</code>
            </div>
          </div>
        </section>

        {/* 15.5 可视化剖面线 */}
        <section className="mb-12">
          <div className="bg-white rounded-xl border-2 border-rose-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-rose-500 to-rose-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                15.5
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-slate-800">可视化剖面线</h3>
                <p className="text-slate-600">展示曲面的横截面和纵切面</p>
              </div>
            </div>
            <div className="mb-4 p-3 bg-rose-50 rounded text-sm text-rose-900">
              Python代码：<code className="bg-white px-2 py-1 rounded">BK_2_Ch15_5.ipynb</code>
            </div>
            
            {/* 交互组件：剖面线可视化器 */}
            <div className="mt-6">
              <CrossSectionVisualizer />
            </div>
          </div>
        </section>

        {/* 15.6 填充曲线下方剖面 */}
        <section className="mb-12">
          <div className="bg-white rounded-xl border-2 border-red-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                15.6
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-slate-800">填充曲线下方剖面</h3>
                <p className="text-slate-600">剖面区域的填充可视化</p>
              </div>
            </div>
            <div className="p-3 bg-red-50 rounded text-sm text-red-900">
              Python代码：<code className="bg-white px-2 py-1 rounded">BK_2_Ch15_6.ipynb</code>
            </div>
          </div>
        </section>

        {/* 15.7 圆形薄膜振荡模式 */}
        <section className="mb-12">
          <div className="bg-white rounded-xl border-2 border-orange-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                15.7
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-slate-800">圆形薄膜振荡模式</h3>
                <p className="text-slate-600">模拟薄膜振动的物理现象</p>
              </div>
            </div>
            <div className="mb-4 p-3 bg-orange-50 rounded text-sm text-orange-900">
              Python代码：<code className="bg-white px-2 py-1 rounded">BK_2_Ch15_7.ipynb</code>
            </div>
            
            {/* 交互组件：薄膜振荡动画器 */}
            <div className="mt-6">
              <MembraneOscillationAnimator />
            </div>
          </div>
        </section>


        {/* 章节总结 */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-slate-50 to-slate-100 border border-slate-200 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">📚 章节总结</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <h3 className="font-semibold text-slate-800 mb-2">网格与映射</h3>
                <ul className="space-y-1 text-slate-700 text-sm">
                  <li>✓ <strong>plot_surface</strong>：精细网格曲面</li>
                  <li>✓ <strong>颜色映射</strong>：第四维数据编码</li>
                  <li>✓ <strong>cmap</strong>：colormap选择</li>
                  <li>✓ <strong>Dirichlet</strong>：单纯形分布</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-slate-800 mb-2">填充与剖面</h3>
                <ul className="space-y-1 text-slate-700 text-sm">
                  <li>✓ <strong>填充平面</strong>：空间分割</li>
                  <li>✓ <strong>剖面线</strong>：横截面、纵切面</li>
                  <li>✓ <strong>区域填充</strong>：曲线下方区域</li>
                  <li>✓ <strong>多层叠加</strong>：复杂结构</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-slate-800 mb-2">物理模拟</h3>
                <ul className="space-y-1 text-slate-700 text-sm">
                  <li>✓ <strong>薄膜振荡</strong>：波动方程</li>
                  <li>✓ <strong>模态分析</strong>：振动模式</li>
                  <li>✓ <strong>时间演化</strong>：动态过程</li>
                  <li>✓ <strong>贝塞尔函数</strong>：解析解</li>
                </ul>
              </div>
            </div>
            <div className="mt-6 p-4 bg-violet-50 rounded-lg border-l-4 border-violet-500">
              <p className="text-violet-900 text-sm">
                <strong>💡 核心洞察</strong>：
                三维曲面进阶技术突破了基础曲面的限制，实现了高维数据的降维展示。
                第四维数据通过颜色映射到三维曲面，让我们能够同时观察四个维度的信息。
                剖面线技术将复杂的三维结构切片展示，帮助理解内部结构。
                物理模拟（如薄膜振荡）展示了数学可视化在科学研究中的强大应用。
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
                <div className="p-4 bg-violet-50 rounded-lg">
                  <h4 className="font-semibold text-violet-900 mb-2">网格曲面</h4>
                  <div className="text-sm text-violet-800 space-y-1">
                    <div>• 使用meshgrid生成X, Y网格</div>
                    <div>• Z = f(X, Y)计算高度</div>
                    <div>• plot_surface绘制连续曲面</div>
                    <div>• 网格密度影响平滑度</div>
                  </div>
                </div>

                <div className="p-4 bg-purple-50 rounded-lg">
                  <h4 className="font-semibold text-purple-900 mb-2">第四维映射</h4>
                  <div className="text-sm text-purple-800 space-y-1">
                    <div>• 空间位置：(x, y, z)</div>
                    <div>• 第四维：用颜色编码</div>
                    <div>• facecolors参数控制</div>
                    <div>• 实现4D数据可视化</div>
                  </div>
                </div>

                <div className="p-4 bg-fuchsia-50 rounded-lg">
                  <h4 className="font-semibold text-fuchsia-900 mb-2">Dirichlet分布</h4>
                  <div className="text-sm text-fuchsia-800 space-y-1">
                    <div>• 定义在单纯形上</div>
                    <div>• 约束：Σxᵢ = 1, xᵢ ≥ 0</div>
                    <div>• 三元Dirichlet：三角形</div>
                    <div>• LDA主题模型基础</div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="p-4 bg-pink-50 rounded-lg">
                  <h4 className="font-semibold text-pink-900 mb-2">填充平面</h4>
                  <div className="text-sm text-pink-800 space-y-1">
                    <div>• plot_surface绘制平面</div>
                    <div>• 可以是水平或倾斜平面</div>
                    <div>• 用于空间分割和参考</div>
                    <div>• alpha控制透明度</div>
                  </div>
                </div>

                <div className="p-4 bg-rose-50 rounded-lg">
                  <h4 className="font-semibold text-rose-900 mb-2">剖面线</h4>
                  <div className="text-sm text-rose-800 space-y-1">
                    <div>• 横截面：固定x或y</div>
                    <div>• 纵切面：固定z</div>
                    <div>• 展示曲面的局部特征</div>
                    <div>• 帮助理解复杂结构</div>
                  </div>
                </div>

                <div className="p-4 bg-orange-50 rounded-lg">
                  <h4 className="font-semibold text-orange-900 mb-2">薄膜振荡</h4>
                  <div className="text-sm text-orange-800 space-y-1">
                    <div>• 波动方程的可视化</div>
                    <div>• 贝塞尔函数解</div>
                    <div>• 振动模态：(m, n)模式</div>
                    <div>• 时间演化动画</div>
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
                <h4 className="font-semibold text-slate-700">曲面绘制</h4>
                <div className="space-y-2 text-xs">
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    ax.plot_surface(X, Y, Z)
                  </div>
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    facecolors=colors
                  </div>
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    cmap=&apos;viridis&apos;
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <h4 className="font-semibold text-slate-700">填充与剖面</h4>
                <div className="space-y-2 text-xs">
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    ax.plot_surface(平面)
                  </div>
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    ax.plot(x, y, z) # 剖面线
                  </div>
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    alpha=0.5 # 透明度
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <h4 className="font-semibold text-slate-700">特殊函数</h4>
                <div className="space-y-2 text-xs">
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    scipy.special.jv # 贝塞尔
                  </div>
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    scipy.stats.dirichlet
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
                <div className="font-semibold text-slate-800 mb-2">Dirichlet分布</div>
                <div className="text-xs text-slate-600 bg-slate-50 p-3 rounded font-mono">
                  f(x₁,...,xₖ) = Γ(Σαᵢ) / ∏Γ(αᵢ) × ∏xᵢ^(αᵢ-1)
                  <br/>
                  约束: Σxᵢ = 1, xᵢ ≥ 0
                </div>
              </div>

              <div className="p-4 bg-white rounded-lg">
                <div className="font-semibold text-slate-800 mb-2">波动方程</div>
                <div className="text-xs text-slate-600 bg-slate-50 p-3 rounded font-mono">
                  ∂²u/∂t² = c²∇²u
                  <br/>
                  圆膜解: u(r,θ,t) = J_m(k·r)cos(mθ)cos(ωt)
                </div>
              </div>

              <div className="p-4 bg-white rounded-lg">
                <div className="font-semibold text-slate-800 mb-2">贝塞尔函数</div>
                <div className="text-xs text-slate-600 bg-slate-50 p-3 rounded font-mono">
                  J_m(x) = Σ(-1)^k/(k!Γ(m+k+1)) (x/2)^(m+2k)
                </div>
              </div>

              <div className="p-4 bg-white rounded-lg">
                <div className="font-semibold text-slate-800 mb-2">单纯形</div>
                <div className="text-xs text-slate-600 bg-slate-50 p-3 rounded font-mono">
                  Δₖ = {'{x ∈ ℝᵏ⁺¹: Σxᵢ=1, xᵢ≥0}'}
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
              {Array.from({ length: 7 }, (_, i) => i + 1).map(num => (
                <div key={num} className="flex items-center gap-2 text-slate-700">
                  <code className="bg-slate-100 px-2 py-1 rounded text-xs">
                    BK_2_Ch15_{num.toString().padStart(2, '0')}.ipynb
                  </code>
                  <span>小节 15.{num}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 p-3 bg-violet-50 rounded text-sm text-violet-800">
              📁 代码位置：<code className="bg-violet-100 px-1 rounded">books/Book2_Beauty-of-Data-Visualization/Book2_Ch15_Python_Codes/</code>
            </div>
          </div>
        </section>

        {/* 延伸阅读 */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-xl p-6">
            <h2 className="text-xl font-bold text-slate-800 mb-4">📖 延伸阅读</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <h4 className="font-semibold text-amber-900">数学基础</h4>
                <ul className="text-sm text-amber-800 space-y-1">
                  <li>• 贝塞尔函数：柱坐标系中的特殊函数</li>
                  <li>• 波动方程：偏微分方程理论</li>
                  <li>• 单纯形几何：凸几何与优化</li>
                  <li>• 贝叶斯统计：Dirichlet先验</li>
                </ul>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-amber-900">实际应用</h4>
                <ul className="text-sm text-amber-800 space-y-1">
                  <li>• 物理模拟：振动、波动、热传导</li>
                  <li>• 主题模型：LDA中的Dirichlet分布</li>
                  <li>• 科学可视化：高维数据展示</li>
                  <li>• 工程分析：结构振动分析</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <footer className="mt-16 text-center text-slate-500 text-sm border-t pt-8">
          <p>Book 2: 可视之美 | Chapter 15: 三维曲面进阶</p>
          <p className="mt-1 text-slate-400 italic">&quot;Visualization gives you answers to questions you didn&apos;t know you had.&quot; — Ben Schneiderman</p>
        </footer>
      </main>
    </div>
  );
}
