import Link from 'next/link';
import SurfaceLab from '@/components/book2/SurfaceLab';
import PartialDerivativeAnimator from '@/components/book2/PartialDerivativeAnimator';
import SpiralLineAnimator from '@/components/book2/SpiralLineAnimator';
import GaussianDistribution3DAnimator from '@/components/book2/GaussianDistribution3DAnimator';
import StemPlot3DAnimator from '@/components/book2/StemPlot3DAnimator';

export default function Chapter14() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book2" className="text-cyan-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 2目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">第14章</span>
          </div>
          <h1 className="text-5xl font-bold mb-4">三维曲面</h1>
          <p className="text-2xl text-cyan-100 mb-2">3D Surface · 可视化连续函数曲面</p>
          <p className="text-cyan-200">从三维线图到曲面可视化，掌握6种高级三维技法</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <Link href="/book2/ch13" className="text-cyan-600 hover:text-cyan-800 flex items-center gap-2 font-semibold">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch13 三维可视化</span>
          </Link>
          <Link href="/book2/ch15" className="text-cyan-600 hover:text-cyan-800 flex items-center gap-2 font-semibold">
            <span>Ch15 下一章</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        <div className="bg-gradient-to-r from-cyan-50 to-blue-50 border-l-4 border-cyan-500 p-6 mb-12 rounded-r-lg">
          <h2 className="text-2xl font-bold text-cyan-900 mb-3">🌊 章节概览</h2>
          <p className="text-cyan-800 leading-relaxed mb-4">
            三维曲面可视化是理解多元函数的关键工具。本章在Ch13三维散点图的基础上，
            系统讲解三维线图、曲面图、投影、参考线、偏导数可视化、火柴梗图等6种高级技法。
            通过曲面图，可以直观展示二元函数的形态、梯度、极值等特征。
            偏导数可视化揭示了函数在不同方向上的变化率，火柴梗图则提供了独特的三维展示方式。
          </p>
          <div className="grid md:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="text-2xl mb-2">📈</div>
              <div className="font-semibold text-cyan-900">三维线图</div>
              <div className="text-sm text-cyan-700">plot3D绘制曲线</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="text-2xl mb-2">🌊</div>
              <div className="font-semibold text-cyan-900">曲面图</div>
              <div className="text-sm text-cyan-700">plot_surface函数</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="text-2xl mb-2">📐</div>
              <div className="font-semibold text-cyan-900">投影与参考线</div>
              <div className="text-sm text-cyan-700">辅助理解曲面</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="text-2xl mb-2">∂</div>
              <div className="font-semibold text-cyan-900">偏导数</div>
              <div className="text-sm text-cyan-700">微分可视化</div>
            </div>
          </div>
        </div>

        {/* 14.1 三维线图 */}
        <section className="mb-12">
          <div className="bg-white rounded-xl border-2 border-cyan-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                14.1
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-slate-800">三维线图</h3>
                <p className="text-slate-600">plot3D 在三维空间中绘制曲线</p>
              </div>
            </div>
            <div className="mb-4 p-3 bg-cyan-50 rounded text-sm text-cyan-900">
              Python代码：<code className="bg-white px-2 py-1 rounded">BK_2_Ch14_1.ipynb</code>
            </div>
            
            {/* 交互组件：三维螺旋线动画器 */}
            <div className="mt-6">
              <SpiralLineAnimator />
            </div>
          </div>
        </section>

        {/* 14.2 一元高斯分布概率密度 */}
        <section className="mb-12">
          <div className="bg-white rounded-xl border-2 border-sky-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-sky-500 to-sky-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                14.2
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-slate-800">一元高斯分布概率密度</h3>
                <p className="text-slate-600">用三维曲面展示正态分布</p>
              </div>
            </div>
            <div className="mb-4 p-3 bg-sky-50 rounded text-sm text-sky-900">
              Python代码：<code className="bg-white px-2 py-1 rounded">BK_2_Ch14_2.ipynb</code>
            </div>
            
            {/* 交互组件：高斯分布3D动画器 */}
            <div className="mt-6">
              <GaussianDistribution3DAnimator />
            </div>
          </div>
        </section>

        {/* 14.3 投影 */}
        <section className="mb-12">
          <div className="bg-white rounded-xl border-2 border-blue-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                14.3
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-slate-800">投影</h3>
                <p className="text-slate-600">将三维曲面投影到坐标平面</p>
              </div>
            </div>
            <div className="mb-4 p-3 bg-blue-50 rounded text-sm text-blue-900">
              Python代码：<code className="bg-white px-2 py-1 rounded">BK_2_Ch14_3.ipynb</code>
            </div>
            
            {/* 交互组件：三维曲面实验室 */}
            <div className="mt-6">
              <SurfaceLab />
            </div>
          </div>
        </section>

        {/* 14.4 参考线 */}
        <section className="mb-12">
          <div className="bg-white rounded-xl border-2 border-indigo-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                14.4
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-slate-800">参考线</h3>
                <p className="text-slate-600">添加辅助线帮助理解曲面</p>
              </div>
            </div>
            <div className="p-3 bg-indigo-50 rounded text-sm text-indigo-900">
              Python代码：<code className="bg-white px-2 py-1 rounded">BK_2_Ch14_4.ipynb</code>
            </div>
          </div>
        </section>

        {/* 14.5 可视化偏导数 */}
        <section className="mb-12">
          <div className="bg-white rounded-xl border-2 border-violet-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-violet-500 to-violet-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                14.5
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-slate-800">可视化偏导数</h3>
                <p className="text-slate-600">展示函数在不同方向的导数</p>
              </div>
            </div>
            <div className="mb-4 p-3 bg-violet-50 rounded text-sm text-violet-900">
              Python代码：<code className="bg-white px-2 py-1 rounded">BK_2_Ch14_5.ipynb</code>
            </div>
            
            {/* 交互组件：偏导数动画器 */}
            <div className="mt-6">
              <PartialDerivativeAnimator />
            </div>
          </div>
        </section>

        {/* 14.6 火柴梗图 */}
        <section className="mb-12">
          <div className="bg-white rounded-xl border-2 border-purple-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                14.6
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-slate-800">火柴梗图</h3>
                <p className="text-slate-600">stem3D 创造独特的三维展示</p>
              </div>
            </div>
            <div className="mb-4 p-3 bg-purple-50 rounded text-sm text-purple-900">
              Python代码：<code className="bg-white px-2 py-1 rounded">BK_2_Ch14_6.ipynb</code>
            </div>
            
            {/* 交互组件：火柴梗图动画器 */}
            <div className="mt-6">
              <StemPlot3DAnimator />
            </div>
          </div>
        </section>

        {/* 章节总结 */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-slate-50 to-slate-100 border border-slate-200 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">📚 章节总结</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <h3 className="font-semibold text-slate-800 mb-2">三维曲线与曲面</h3>
                <ul className="space-y-1 text-slate-700 text-sm">
                  <li>✓ <strong>plot3D</strong>：三维线图</li>
                  <li>✓ <strong>plot_surface</strong>：三维曲面</li>
                  <li>✓ <strong>plot_wireframe</strong>：网格曲面</li>
                  <li>✓ <strong>mesh网格</strong>：X, Y网格生成</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-slate-800 mb-2">辅助可视化</h3>
                <ul className="space-y-1 text-slate-700 text-sm">
                  <li>✓ <strong>投影</strong>：曲面到平面的映射</li>
                  <li>✓ <strong>参考线</strong>：等值线、切线</li>
                  <li>✓ <strong>等高线</strong>：contour3D</li>
                  <li>✓ <strong>火柴梗图</strong>：stem3D</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-slate-800 mb-2">数学应用</h3>
                <ul className="space-y-1 text-slate-700 text-sm">
                  <li>✓ <strong>概率密度</strong>：高斯分布曲面</li>
                  <li>✓ <strong>偏导数</strong>：方向导数可视化</li>
                  <li>✓ <strong>梯度</strong>：函数变化方向</li>
                  <li>✓ <strong>优化</strong>：损失函数曲面</li>
                </ul>
              </div>
            </div>
            <div className="mt-6 p-4 bg-cyan-50 rounded-lg border-l-4 border-cyan-500">
              <p className="text-cyan-900 text-sm">
                <strong>💡 核心洞察</strong>：
                三维曲面图将抽象的二元函数具象化为可见的几何形态。
                通过观察曲面的起伏、凹凸、极值点，可以直观理解函数的性质。
                偏导数揭示了函数在不同方向上的变化速率，是理解梯度下降等优化算法的关键。
                投影和参考线则帮助我们在三维和二维之间建立联系，降低理解难度。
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
                <div className="p-4 bg-cyan-50 rounded-lg">
                  <h4 className="font-semibold text-cyan-900 mb-2">网格生成</h4>
                  <div className="text-sm text-cyan-800 space-y-1">
                    <div>• np.meshgrid(x, y)：生成X, Y网格</div>
                    <div>• Z = f(X, Y)：计算高度值</div>
                    <div>• 网格点数决定曲面平滑度</div>
                    <div>• 密集网格→精细曲面</div>
                  </div>
                </div>

                <div className="p-4 bg-sky-50 rounded-lg">
                  <h4 className="font-semibold text-sky-900 mb-2">曲面类型</h4>
                  <div className="text-sm text-sky-800 space-y-1">
                    <div>• <strong>plot_surface</strong>：实心曲面</div>
                    <div>• <strong>plot_wireframe</strong>：线框曲面</div>
                    <div>• <strong>contour3D</strong>：三维等高线</div>
                    <div>• <strong>stem3D</strong>：火柴梗图</div>
                  </div>
                </div>

                <div className="p-4 bg-blue-50 rounded-lg">
                  <h4 className="font-semibold text-blue-900 mb-2">投影</h4>
                  <div className="text-sm text-blue-800 space-y-1">
                    <div>• 将三维曲面投影到xy/xz/yz平面</div>
                    <div>• offset参数控制投影位置</div>
                    <div>• 帮助理解曲面的平面特征</div>
                    <div>• 常与等高线结合使用</div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="p-4 bg-indigo-50 rounded-lg">
                  <h4 className="font-semibold text-indigo-900 mb-2">偏导数</h4>
                  <div className="text-sm text-indigo-800 space-y-1">
                    <div>• ∂f/∂x：沿x方向的变化率</div>
                    <div>• ∂f/∂y：沿y方向的变化率</div>
                    <div>• 梯度向量：∇f = (∂f/∂x, ∂f/∂y)</div>
                    <div>• 指向函数增长最快的方向</div>
                  </div>
                </div>

                <div className="p-4 bg-violet-50 rounded-lg">
                  <h4 className="font-semibold text-violet-900 mb-2">高斯分布曲面</h4>
                  <div className="text-sm text-violet-800 space-y-1 text-xs">
                    <div>• f(x) = 1/(σ√(2π)) exp(-(x-μ)²/(2σ²))</div>
                    <div>• 钟形曲线的三维展示</div>
                    <div>• 峰值在μ处，宽度由σ控制</div>
                    <div>• 正态分布的几何直觉</div>
                  </div>
                </div>

                <div className="p-4 bg-purple-50 rounded-lg">
                  <h4 className="font-semibold text-purple-900 mb-2">火柴梗图</h4>
                  <div className="text-sm text-purple-800 space-y-1">
                    <div>• 从xy平面垂直向上的线段</div>
                    <div>• 高度表示函数值</div>
                    <div>• 离散数据的独特展示</div>
                    <div>• 适合展示稀疏三维数据</div>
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
                    ax.plot_wireframe(X, Y, Z)
                  </div>
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    ax.contour3D(X, Y, Z)
                  </div>
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    ax.plot3D(x, y, z)
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <h4 className="font-semibold text-slate-700">网格与数据</h4>
                <div className="space-y-2 text-xs">
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    X, Y = np.meshgrid(x, y)
                  </div>
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    Z = f(X, Y)
                  </div>
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    np.gradient(Z)
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <h4 className="font-semibold text-slate-700">特殊图形</h4>
                <div className="space-y-2 text-xs">
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    ax.stem3D(x, y, z)
                  </div>
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    ax.contour(X, Y, Z, offset=z0)
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 数学公式 */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-6">
            <h2 className="text-xl font-bold text-slate-800 mb-4">📐 核心数学公式</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 bg-white rounded-lg">
                <div className="font-semibold text-slate-800 mb-2">偏导数</div>
                <div className="text-xs text-slate-600 bg-slate-50 p-3 rounded font-mono">
                  ∂f/∂x = lim(h→0) [f(x+h,y) - f(x,y)] / h
                  <br/>
                  ∂f/∂y = lim(h→0) [f(x,y+h) - f(x,y)] / h
                </div>
              </div>

              <div className="p-4 bg-white rounded-lg">
                <div className="font-semibold text-slate-800 mb-2">梯度向量</div>
                <div className="text-xs text-slate-600 bg-slate-50 p-3 rounded font-mono">
                  ∇f(x,y) = (∂f/∂x, ∂f/∂y)
                  <br/>
                  指向函数增长最快的方向
                </div>
              </div>

              <div className="p-4 bg-white rounded-lg">
                <div className="font-semibold text-slate-800 mb-2">方向导数</div>
                <div className="text-xs text-slate-600 bg-slate-50 p-3 rounded font-mono">
                  D_u f = ∇f · u
                  <br/>
                  u为单位方向向量
                </div>
              </div>

              <div className="p-4 bg-white rounded-lg">
                <div className="font-semibold text-slate-800 mb-2">高斯函数</div>
                <div className="text-xs text-slate-600 bg-slate-50 p-3 rounded font-mono">
                  f(x) = (1/(σ√(2π))) exp(-(x-μ)²/(2σ²))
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
              {Array.from({ length: 6 }, (_, i) => i + 1).map(num => (
                <div key={num} className="flex items-center gap-2 text-slate-700">
                  <code className="bg-slate-100 px-2 py-1 rounded text-xs">
                    BK_2_Ch14_{num.toString().padStart(2, '0')}.ipynb
                  </code>
                  <span>小节 14.{num}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 p-3 bg-cyan-50 rounded text-sm text-cyan-800">
              📁 代码位置：<code className="bg-cyan-100 px-1 rounded">books/Book2_Beauty-of-Data-Visualization/Book2_Ch14_Python_Codes/</code>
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
                  <li>• 多元微积分：偏导数、梯度、方向导数</li>
                  <li>• 向量分析：梯度、散度、旋度</li>
                  <li>• 微分几何：曲面的切平面、法向量</li>
                  <li>• 优化理论：梯度下降、牛顿法</li>
                </ul>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-amber-900">实际应用</h4>
                <ul className="text-sm text-amber-800 space-y-1">
                  <li>• 机器学习：损失函数曲面可视化</li>
                  <li>• 地理信息：地形高程图</li>
                  <li>• 物理模拟：势能面、电场分布</li>
                  <li>• 金融分析：期权价格曲面</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <footer className="mt-16 text-center text-slate-500 text-sm border-t pt-8">
          <p>Book 2: 可视之美 | Chapter 14: 三维曲面</p>
          <p className="mt-1 text-slate-400 italic">&quot;The purpose of computing is insight, not numbers.&quot; — Richard Hamming</p>
        </footer>
      </main>
    </div>
  );
}
