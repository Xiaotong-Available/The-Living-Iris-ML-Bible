import Link from 'next/link';
import ContourLab from '@/components/book2/ContourLab';
import DecisionBoundaryAnimator from '@/components/book2/DecisionBoundaryAnimator';

export default function Chapter10() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book2" className="text-cyan-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 2目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">第10章</span>
          </div>
          <h1 className="text-5xl font-bold mb-4">等高线、网格、三角剖分</h1>
          <p className="text-2xl text-cyan-100 mb-2">Contour, Grid & Triangulation · 二维函数的可视化艺术</p>
          <p className="text-cyan-200">从基础网格到高级剖分，掌握7种二维可视化技法</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <Link href="/book2/ch09" className="text-cyan-600 hover:text-cyan-800 flex items-center gap-2 font-semibold">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch09 极坐标系</span>
          </Link>
          <Link href="/book2/ch11" className="text-cyan-600 hover:text-cyan-800 flex items-center gap-2 font-semibold">
            <span>Ch11 下一章</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        <div className="bg-gradient-to-r from-cyan-50 to-blue-50 border-l-4 border-cyan-500 p-6 mb-12 rounded-r-lg">
          <h2 className="text-2xl font-bold text-cyan-900 mb-3">🗺️ 章节概览</h2>
          <p className="text-cyan-800 leading-relaxed mb-4">
            等高线（Contour）是二维函数可视化的经典方法，通过连接函数值相等的点形成曲线，
            直观展示函数的"地形"。本章系统讲解网格生成、等高线绘制、决策边界可视化、
            几何变换，以及三角剖分（Triangulation）等7种技法，
            广泛应用于地理学、气象学、机器学习等领域。
          </p>
          <div className="grid md:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="text-2xl mb-2">🌐</div>
              <div className="font-semibold text-cyan-900">网格与等高线</div>
              <div className="text-sm text-cyan-700">meshgrid、contour</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="text-2xl mb-2">🎯</div>
              <div className="font-semibold text-cyan-900">决策边界</div>
              <div className="text-sm text-cyan-700">分类模型可视化</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="text-2xl mb-2">🔄</div>
              <div className="font-semibold text-cyan-900">几何变换</div>
              <div className="text-sm text-cyan-700">线性与非线性</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="text-2xl mb-2">🔺</div>
              <div className="font-semibold text-cyan-900">三角剖分</div>
              <div className="text-sm text-cyan-700">Delaunay、网格细化</div>
            </div>
          </div>
        </div>

        {/* 10.1 网格数据 */}
        <section className="mb-12">
          <div className="bg-white rounded-xl border-2 border-cyan-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                10.1
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-slate-800">网格数据</h3>
                <p className="text-slate-600">numpy.meshgrid()生成二维和三维网格坐标</p>
              </div>
            </div>

            <div className="mt-4 space-y-4">
              <div className="p-4 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-lg border-l-4 border-cyan-500">
                <p className="text-cyan-900 text-sm mb-2">
                  <strong>🌐 numpy.meshgrid()函数</strong>
                </p>
                <ul className="text-cyan-800 text-sm space-y-1">
                  <li>• <strong>图1</strong>：numpy.meshgrid()生成二维网格数据（将两个一维数组转换为多维坐标矩阵）</li>
                  <li>• <strong>图2</strong>：三维空间看二维网格状坐标</li>
                  <li>• <strong>用途</strong>：网格状坐标用于绘制网格曲面、等高线等（图3）</li>
                </ul>
              </div>

              <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border-l-4 border-blue-500">
                <p className="text-blue-900 text-sm mb-2">
                  <strong>🎛️ 颗粒度</strong>
                </p>
                <ul className="text-blue-800 text-sm space-y-1">
                  <li>• <strong>图4</strong>：颗粒度低（网格稀疏，可视化效果不理想）</li>
                  <li>• <strong>图5</strong>：颗粒度过高（计算量大，本书将分别从等高线、网格曲面等几个角度继续颗粒度）</li>
                </ul>
              </div>

              <div className="p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg border-l-4 border-indigo-500">
                <p className="text-indigo-900 text-sm mb-2">
                  <strong>🎭 使用面具(mask)</strong>
                </p>
                <ul className="text-indigo-800 text-sm space-y-1">
                  <li>• <strong>图6</strong>：对于网格数据可以使用面具(mask)，显示不同于满足条件的部分网格数据</li>
                </ul>
              </div>

              <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border-l-4 border-purple-500">
                <p className="text-purple-900 text-sm mb-2">
                  <strong>🔺 三维网格与三角剖分</strong>
                </p>
                <ul className="text-purple-800 text-sm space-y-1">
                  <li>• <strong>图7</strong>：三维网格（除了方正正方网格，本系列从还会介绍极坐标网格、三角网格）</li>
                  <li>• <strong>图8</strong>：极坐标网格（先后首先从极坐标标转化为平面直角坐标网格，最后再转换为平面直角坐标标网格坐标，从numpy.linspace()生成极数、极轴的数组，然后用numpy.meshgrid()生成极坐标网格坐标）</li>
                  <li>• <strong>图9</strong>：Delaunay三角剖分（matplotlib.tri提供了多种方便的工具和函数，使用户尸可以方便地进行可视化和分析）</li>
                  <li>• <strong>图10</strong>：三角网格（matplotlib.tri可以创建三角网格，可以使用Triangulation类从定义的点集中创建一个三角网格，也可以使用其他函数生成各种类型的网格，如Delaunay三角剖分等）</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 10.2 等高线 */}
        <section className="mb-12">
          <div className="bg-white rounded-xl border-2 border-blue-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                10.2
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-slate-800">等高线</h3>
                <p className="text-slate-600">平面等高线、三维等高线的绘制和应用</p>
              </div>
            </div>

            <div className="mt-4 space-y-4">
              <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border-l-4 border-blue-500">
                <p className="text-blue-900 text-sm mb-2">
                  <strong>📏 等高线原理</strong>
                </p>
                <ul className="text-blue-800 text-sm space-y-1">
                  <li>• 等高线图是一种展示三维数据的方式，其中相同数值的数据点被连接成曲线，形成轮廓线</li>
                  <li>• <strong>图11</strong>：二元函数相当于一座山峰，在平行于x₁x₂平面在特定高度切一刀，得到的轮廓线就是一条等高线</li>
                  <li>• 一系列轮廓线的高度一般不同高度（图12、13）</li>
                </ul>
              </div>

              <div className="p-4 bg-gradient-to-r from-cyan-50 to-teal-50 rounded-lg border-l-4 border-cyan-500">
                <p className="text-cyan-900 text-sm mb-2">
                  <strong>🏷️ 给等高线做注释</strong>
                </p>
                <ul className="text-cyan-800 text-sm space-y-1">
                  <li>• <strong>图14</strong>：给等高线做注释</li>
                  <li>• <strong>图15</strong>：单色等高线</li>
                </ul>
              </div>

              <div className="p-4 bg-gradient-to-r from-teal-50 to-green-50 rounded-lg border-l-4 border-teal-500">
                <p className="text-teal-900 text-sm mb-2">
                  <strong>🎨 填充等高线</strong>
                </p>
                <ul className="text-teal-800 text-sm space-y-1">
                  <li>• <strong>matplotlib.pyplot.contourf()</strong>：函数contourf是Matplotlib库中用于绘制等高线填充图的函数</li>
                  <li>• <strong>图16</strong>：填充等高线原理（其原理是通过将数据转换为等高线线段的集合，然后根据某中每个等高线所在的区域填充，将具有根据指定的colormap进行选择）</li>
                  <li>• <strong>图17</strong>：平面填充等高线</li>
                  <li>• <strong>参数控制</strong>：levels参数来控制填充等级数量和大小，alpha参数来控制填充颜色的透明度，extend参数来控制在levels范围之外的值应如何处理</li>
                </ul>
              </div>

              <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border-l-4 border-green-500">
                <p className="text-green-900 text-sm mb-2">
                  <strong>🤖 机器学习应用：决策边界</strong>
                </p>
                <ul className="text-green-800 text-sm space-y-1">
                  <li>• <strong>图23</strong>：在机器学习中，填充等高线常被用来绘制决策边界（分类尾花数据集、朴素贝叶斯两方法分类鸢尾花数据集的决策边界）</li>
                </ul>
              </div>

              <div className="p-4 bg-gradient-to-r from-emerald-50 to-lime-50 rounded-lg border-l-4 border-emerald-500">
                <p className="text-emerald-900 text-sm mb-2">
                  <strong>📊 颗粒度</strong>
                </p>
                <ul className="text-emerald-800 text-sm space-y-1">
                  <li>• 前文提过，绘制连续等高线基于网格数据的颗粒度是否平滑，也就是关于网格数据提的颗粒度是否平滑细腻</li>
                  <li>• <strong>图18</strong>：绘制等高线采用的网格提据颗粒度然过于粗糙，这导致不管是二维等高线，还是平面等高线都非常粗糙</li>
                </ul>
              </div>
            </div>

            <div className="mt-6">
              <ContourLab />
            </div>

            <div className="mt-6">
              <DecisionBoundaryAnimator />
            </div>
          </div>
        </section>

        {/* 10.3 三角剖分 */}
        <section className="mb-12">
          <div className="bg-white rounded-xl border-2 border-indigo-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                10.3
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-slate-800">三角剖分</h3>
                <p className="text-slate-600">Delaunay三角剖分与等高线可视化</p>
              </div>
            </div>

            <div className="mt-4 space-y-4">
              <div className="p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg border-l-4 border-indigo-500">
                <p className="text-indigo-900 text-sm mb-2">
                  <strong>🔺 Delaunay三角剖分</strong>
                </p>
                <ul className="text-indigo-800 text-sm space-y-1">
                  <li>• <strong>定义</strong>：Delaunay triangulation是计算几何中的一个重要概念，用于将给定的几何形状剖分为一组不重叠的三角形，它的名字来源于它的发明者Boris Delaunay</li>
                  <li>• <strong>详细说明</strong>：三角剖分的目标是将一个多边形或多边形的集合分割成一组互不相交的三角形，使得这些三角形的顶点恰好是原始几何形状的顶点，并且任意两个三角形之间的交集只能是共享一个边或顶点</li>
                  <li>• <strong>Delaunay三角剖分</strong>：计算机图形学、计算几何和计算机视觉中常用的技术之一，它在三维重建、图像处理、自然语言处理、机器学习等领域都有广泛的应用</li>
                </ul>
              </div>

              <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border-l-4 border-purple-500">
                <p className="text-purple-900 text-sm mb-2">
                  <strong>📦 matplotlib.tri模块</strong>
                </p>
                <ul className="text-purple-800 text-sm space-y-1">
                  <li>• <strong>matplotlib.tri</strong>：Matplotlib中的一个模块，提供了三角剖分的绘图功能</li>
                  <li>• <strong>scipy.spatial</strong>：中的Delaunay类可以帮助我们生成一个点集的Delaunay三角剖分，它可以用于构建三角形网格、寻找最近邻等等</li>
                </ul>
              </div>

              <div className="p-4 bg-gradient-to-r from-pink-50 to-rose-50 rounded-lg border-l-4 border-pink-500">
                <p className="text-pink-900 text-sm mb-2">
                  <strong>🎨 三角网格可视化</strong>
                </p>
                <ul className="text-pink-800 text-sm space-y-1">
                  <li>• <strong>图21(a)</strong>：网格可以手动设定，也可以自动生成。自动生成的三角网格采用Delaunay三角剖分。三角网格可以帮助我们绘制各种类型的三角形网格，例如等高线图、三角形色块图和三角形曲面图等</li>
                  <li>• <strong>图21(b)</strong>：三角网格等高线图</li>
                </ul>
              </div>

              <div className="p-4 bg-gradient-to-r from-rose-50 to-red-50 rounded-lg border-l-4 border-rose-500">
                <p className="text-rose-900 text-sm mb-2">
                  <strong>🎛️ 颗粒度</strong>
                </p>
                <ul className="text-rose-800 text-sm space-y-1">
                  <li>• <strong>图22</strong>：三角网格颗粒度（small triangles = 4, 16, 64）</li>
                  <li>• <strong>细化次数</strong>：三角网格可以通过多次细化提高颗粒度。前后细化五次就得到三角网格(图21b)，颗粒度越高，三角网格也越密集，对基本计算矩阵</li>
                  <li>• <strong>matplotlib.tri.Triangulation()</strong>：简称tri.Triangulation()，根据给定的边和顶点生成的三角形，corners中有三个点</li>
                  <li>• <strong>matplotlib.tri.UniformTriRefiner()</strong>：简称tri.UniformTriRefiner()，将三角形网格均匀细化若干次</li>
                  <li>• <strong>refiner.refine_triangulation()</strong>：参数subdiv控制三角形网格的细化次数，我们可以看到每细化一次就会得到更密的三角网格</li>
                  <li>• <strong>matplotlib.pyplot.subplot()</strong>：简称plt.subplot()，创建1行4列子图，并在第idx小开始绘制子图序</li>
                  <li>• <strong>matplotlib.pyplot.triplot()</strong>：简称plt.triplot()，绘制三角剖分线条图</li>
                </ul>
              </div>

              <div className="p-4 bg-gradient-to-r from-red-50 to-orange-50 rounded-lg border-l-4 border-red-500">
                <p className="text-red-900 text-sm mb-2">
                  <strong>🤖 决策边界应用</strong>
                </p>
                <ul className="text-red-800 text-sm space-y-1">
                  <li>• <strong>图23</strong>：利用contourf()绘制决策边界等高线（两种不同的决策边界可视化）</li>
                </ul>
              </div>

              <div className="p-4 bg-gradient-to-r from-orange-50 to-amber-50 rounded-lg border-l-4 border-orange-500">
                <p className="text-orange-900 text-sm mb-2">
                  <strong>🔄 线性与非线性变换</strong>
                </p>
                <ul className="text-orange-800 text-sm space-y-1">
                  <li>• <strong>图24</strong>：线性、非线性变换，利用contour绘制，第1组（6种不同的网格变换模式）</li>
                  <li>• <strong>图25</strong>：线性、非线性变换，利用contour绘制，第2组（6种不同的网格变换模式）</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 章节总结 */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-slate-50 to-slate-100 border border-slate-200 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">📚 章节总结</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <h3 className="font-semibold text-slate-800 mb-2">网格与等高线</h3>
                <ul className="space-y-1 text-slate-700 text-sm">
                  <li>✓ <strong>meshgrid</strong>：生成坐标网格</li>
                  <li>✓ <strong>contour</strong>：等高线</li>
                  <li>✓ <strong>contourf</strong>：填充等高线</li>
                  <li>✓ <strong>颗粒度</strong>：控制层数和平滑度</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-slate-800 mb-2">决策边界与变换</h3>
                <ul className="space-y-1 text-slate-700 text-sm">
                  <li>✓ <strong>决策边界</strong>：分类器可视化</li>
                  <li>✓ <strong>线性变换</strong>：旋转、缩放</li>
                  <li>✓ <strong>非线性变换</strong>：极坐标、对数</li>
                  <li>✓ <strong>应用</strong>：机器学习模型理解</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-slate-800 mb-2">三角剖分</h3>
                <ul className="space-y-1 text-slate-700 text-sm">
                  <li>✓ <strong>Delaunay</strong>：最优三角剖分</li>
                  <li>✓ <strong>Voronoi图</strong>：对偶结构</li>
                  <li>✓ <strong>网格细化</strong>：颗粒度控制</li>
                  <li>✓ <strong>应用</strong>：有限元、地形建模</li>
                </ul>
              </div>
            </div>
            <div className="mt-6 p-4 bg-cyan-50 rounded-lg border-l-4 border-cyan-500">
              <p className="text-cyan-900 text-sm">
                <strong>💡 核心洞察</strong>：
                等高线将三维信息压缩到二维平面，通过"等值线"直观展示函数的变化趋势。
                在地理学中，等高线表示海拔；在气象学中，等压线、等温线描述气象场；
                在机器学习中，决策边界可视化模型的分类逻辑。三角剖分则为不规则数据提供了
                结构化网格，是有限元分析、计算几何的基础。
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
                  <h4 className="font-semibold text-cyan-900 mb-2">等高线（Contour）</h4>
                  <div className="text-sm text-cyan-800 space-y-1">
                    <div>• 定义：函数 z = f(x, y) 值相等的点连成的曲线</div>
                    <div>• 数学：f(x, y) = c（c为常数）</div>
                    <div>• 特性：等高线永不相交</div>
                    <div>• 密集程度反映梯度大小</div>
                  </div>
                </div>

                <div className="p-4 bg-blue-50 rounded-lg">
                  <h4 className="font-semibold text-blue-900 mb-2">网格生成</h4>
                  <div className="text-sm text-blue-800 space-y-1">
                    <div className="font-mono text-xs bg-white p-2 rounded">
                      x = np.linspace(-5, 5, 100)
                      <br/>
                      y = np.linspace(-5, 5, 100)
                      <br/>
                      X, Y = np.meshgrid(x, y)
                    </div>
                    <div className="mt-2">生成规则网格用于函数计算</div>
                  </div>
                </div>

                <div className="p-4 bg-indigo-50 rounded-lg">
                  <h4 className="font-semibold text-indigo-900 mb-2">决策边界</h4>
                  <div className="text-sm text-indigo-800 space-y-1">
                    <div>• 分类器输出概率 P(y=1|x) = 0.5 的边界</div>
                    <div>• 线性分类器：直线或超平面</div>
                    <div>• 非线性：SVM、神经网络的复杂边界</div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="p-4 bg-purple-50 rounded-lg">
                  <h4 className="font-semibold text-purple-900 mb-2">三角剖分原理</h4>
                  <div className="text-sm text-purple-800 space-y-1">
                    <div>• <strong>Delaunay三角剖分</strong>：最大化最小角</div>
                    <div>• 性质：任何三角形外接圆内不包含其他点</div>
                    <div>• 对偶：Voronoi图（每个点的影响区域）</div>
                    <div>• 应用：地形建模、有限元网格</div>
                  </div>
                </div>

                <div className="p-4 bg-pink-50 rounded-lg">
                  <h4 className="font-semibold text-pink-900 mb-2">几何变换</h4>
                  <div className="text-sm text-pink-800 space-y-1">
                    <div>• <strong>线性变换</strong>：矩阵乘法</div>
                    <div className="font-mono text-xs">[x', y'] = A · [x, y]</div>
                    <div className="mt-1">• <strong>非线性变换</strong>：极坐标、对数</div>
                    <div className="font-mono text-xs">r = √(x²+y²), θ = atan2(y,x)</div>
                  </div>
                </div>

                <div className="p-4 bg-green-50 rounded-lg">
                  <h4 className="font-semibold text-green-900 mb-2">颗粒度控制</h4>
                  <div className="text-sm text-green-800 space-y-1">
                    <div>• 等高线：levels参数控制层数</div>
                    <div>• 网格：meshgrid点数影响平滑度</div>
                    <div>• 三角剖分：细化次数控制精度</div>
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
                <h4 className="font-semibold text-slate-700">网格生成</h4>
                <div className="space-y-2 text-xs">
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    np.meshgrid(x, y)
                  </div>
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    np.mgrid[x1:x2:step, y1:y2:step]
                  </div>
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    np.ogrid[x1:x2:step, y1:y2:step]
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <h4 className="font-semibold text-slate-700">等高线绘制</h4>
                <div className="space-y-2 text-xs">
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    plt.contour(X, Y, Z, levels=10)
                  </div>
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    plt.contourf(X, Y, Z, levels=10, cmap=&apos;viridis&apos;)
                  </div>
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    plt.clabel(CS, inline=True, fontsize=10)
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <h4 className="font-semibold text-slate-700">三角剖分</h4>
                <div className="space-y-2 text-xs">
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    from scipy.spatial import Delaunay
                  </div>
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    tri = Delaunay(points)
                  </div>
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    plt.triplot(x, y, tri.simplices)
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 应用场景 */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-xl p-6">
            <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">🌍</span>
              应用场景
            </h2>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="p-4 bg-white rounded-lg">
                <div className="text-2xl mb-2">🗺️</div>
                <div className="font-semibold text-slate-800 mb-1">地理与地形</div>
                <div className="text-xs text-slate-600">
                  等高线地图展示海拔变化，地形起伏一目了然。
                  三角剖分用于数字地形模型（DTM）建模。
                </div>
              </div>
              <div className="p-4 bg-white rounded-lg">
                <div className="text-2xl mb-2">🌡️</div>
                <div className="font-semibold text-slate-800 mb-1">气象学</div>
                <div className="text-xs text-slate-600">
                  等压线、等温线描述气象场分布，
                  帮助气象学家分析天气系统和预测趋势。
                </div>
              </div>
              <div className="p-4 bg-white rounded-lg">
                <div className="text-2xl mb-2">🤖</div>
                <div className="font-semibold text-slate-800 mb-1">机器学习</div>
                <div className="text-xs text-slate-600">
                  决策边界可视化分类器的分类逻辑，
                  理解模型如何划分不同类别的样本。
                </div>
              </div>
              <div className="p-4 bg-white rounded-lg">
                <div className="text-2xl mb-2">⚙️</div>
                <div className="font-semibold text-slate-800 mb-1">工程仿真</div>
                <div className="text-xs text-slate-600">
                  有限元分析（FEA）使用三角网格，
                  计算结构应力、热传导等物理场。
                </div>
              </div>
              <div className="p-4 bg-white rounded-lg">
                <div className="text-2xl mb-2">🎨</div>
                <div className="font-semibold text-slate-800 mb-1">图形学与CAD</div>
                <div className="text-xs text-slate-600">
                  三角剖分用于曲面建模、网格简化、
                  纹理映射等计算机图形学应用。
                </div>
              </div>
              <div className="p-4 bg-white rounded-lg">
                <div className="text-2xl mb-2">📊</div>
                <div className="font-semibold text-slate-800 mb-1">数据可视化</div>
                <div className="text-xs text-slate-600">
                  不规则散点数据插值后用等高线展示，
                  揭示数据的空间分布模式。
                </div>
              </div>
            </div>
          </div>
        </section>


        {/* 延伸阅读 */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 rounded-xl p-6">
            <h2 className="text-xl font-bold text-slate-800 mb-4">📖 延伸阅读</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <h4 className="font-semibold text-blue-900">理论基础</h4>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• 多元函数微积分：梯度、方向导数</li>
                  <li>• 计算几何：Delaunay三角剖分、Voronoi图</li>
                  <li>• 数值分析：插值方法、网格细化</li>
                  <li>• 拓扑学：网格连接性、边界检测</li>
                </ul>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-blue-900">高级主题</h4>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• 有限元方法（FEM）：结构分析、流体仿真</li>
                  <li>• 地理信息系统（GIS）：空间数据可视化</li>
                  <li>• 计算流体力学（CFD）：流场可视化</li>
                  <li>• 3D重建：点云三角化、曲面拟合</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <footer className="mt-16 text-center text-slate-500 text-sm border-t pt-8">
          <p>Book 2: 可视之美 | Chapter 10: 等高线、网格、三角剖分</p>
          <p className="mt-1 text-slate-400 italic">&quot;The beauty of mathematics only shows itself to more patient followers.&quot; — Maryam Mirzakhani</p>
        </footer>
      </main>
    </div>
  );
}
