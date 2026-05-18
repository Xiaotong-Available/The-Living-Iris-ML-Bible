import Link from 'next/link';
import PatchesLab from '@/components/book2/PatchesLab';
import GeometricArtAnimator from '@/components/book2/GeometricArtAnimator';

export default function Chapter12() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-pink-600 to-rose-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book2" className="text-pink-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 2目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">第12章</span>
          </div>
          <h1 className="text-5xl font-bold mb-4">Patches：几何图形</h1>
          <p className="text-2xl text-pink-100 mb-2">Geometric Shapes · 用图形补丁创造艺术</p>
          <p className="text-pink-200">从基础形状到生成艺术，掌握13种几何可视化技法</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <Link href="/book2/ch11" className="text-pink-600 hover:text-pink-800 flex items-center gap-2 font-semibold">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch11 热图与伪彩色</span>
          </Link>
          <Link href="/book2/ch13" className="text-pink-600 hover:text-pink-800 flex items-center gap-2 font-semibold">
            <span>Ch13 下一章</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        <div className="bg-gradient-to-r from-pink-50 to-rose-50 border-l-4 border-pink-500 p-6 mb-12 rounded-r-lg">
          <h2 className="text-2xl font-bold text-pink-900 mb-3">🎨 章节概览</h2>
          <p className="text-pink-800 leading-relaxed mb-4">
            Patches（图形补丁）是Matplotlib中用于绘制几何图形的核心工具，可以创建圆形、椭圆、矩形、多边形等各种形状。
            本章系统讲解使用patches绘制基础几何形状、创建生成艺术、实现填充效果、添加阴影、
            以及通过仿射变换实现旋转、缩放、平移等13种技法。
            Patches不仅用于数据可视化标注，更是创作数学艺术和几何图案的强大工具。
          </p>
          <div className="grid md:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="text-2xl mb-2">⭕</div>
              <div className="font-semibold text-pink-900">基础图形</div>
              <div className="text-sm text-pink-700">Circle、Ellipse、Rectangle</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="text-2xl mb-2">✨</div>
              <div className="font-semibold text-pink-900">生成艺术</div>
              <div className="text-sm text-pink-700">几何图案创作</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="text-2xl mb-2">🎨</div>
              <div className="font-semibold text-pink-900">填充与阴影</div>
              <div className="text-sm text-pink-700">横向、纵向填充</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="text-2xl mb-2">🔄</div>
              <div className="font-semibold text-pink-900">仿射变换</div>
              <div className="text-sm text-pink-700">旋转、缩放、平移</div>
            </div>
          </div>
        </div>

        {/* 12.1 使用patches绘制平面几何形状 */}
        <section className="mb-12">
          <div className="bg-white rounded-xl border-2 border-pink-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-pink-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                12.1
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-slate-800">使用patches绘制平面几何形状</h3>
                <p className="text-slate-600">Circle、Ellipse、Rectangle、Polygon等基础形状</p>
              </div>
            </div>

            <div className="mt-4 p-4 bg-gradient-to-r from-pink-50 to-rose-50 rounded-lg border-l-4 border-pink-500">
              <p className="text-pink-900 text-sm mb-2">
                <strong>🎨 matplotlib.patches 中常见的几何图形</strong>
              </p>
              <ul className="text-pink-800 text-sm space-y-1">
                <li>• <strong>图1</strong>：9种基础形状（Circle、Rectangle、Wedge、RegularPolygon、Ellipse、Arrow、PathPatch、FancyBboxPatch、Line2D）</li>
                <li>• <strong>图2</strong>：利用patches绘制正圆，以及外切、内接多边形（4、5、6、8边形）</li>
                <li>• <strong>图3</strong>：画形内接和外接多边形的几何关系</li>
              </ul>
            </div>

            <div className="mt-6">
              <PatchesLab />
            </div>
          </div>
        </section>

        {/* 12.2 填充 */}
        <section className="mb-12">
          <div className="bg-white rounded-xl border-2 border-rose-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-rose-500 to-rose-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                12.2
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-slate-800">填充</h3>
                <p className="text-slate-600">fill_between 和 fill_betweenx 的多种用法</p>
              </div>
            </div>

            <div className="mt-4 p-4 bg-gradient-to-r from-rose-50 to-red-50 rounded-lg border-l-4 border-rose-500">
              <p className="text-rose-900 text-sm mb-2">
                <strong>🎯 沿横轴辅助填充</strong>
              </p>
              <ul className="text-rose-800 text-sm space-y-1">
                <li>• <strong>图4-5</strong>：曲线和水平线之间填充区域，where条件控制，不同颜色</li>
                <li>• <strong>图6</strong>：两条曲线之间沿横轴填充</li>
                <li>• <strong>图7</strong>：沿纵轴填充（fill_betweenx）</li>
                <li>• <strong>图8</strong>：参考填充色块（axhspan和axvspan）</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 12.3 更多应用 */}
        <section className="mb-12">
          <div className="bg-white rounded-xl border-2 border-red-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                12.3
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-slate-800">更多应用</h3>
                <p className="text-slate-600">fill、旋转、仿射变换等高级应用</p>
              </div>
            </div>

            <div className="mt-4 p-4 bg-gradient-to-r from-red-50 to-orange-50 rounded-lg border-l-4 border-red-500">
              <p className="text-red-900 text-sm mb-2">
                <strong>✨ 用fill填充</strong>
              </p>
              <ul className="text-red-800 text-sm space-y-1">
                <li>• <strong>图9</strong>：用fill旋转连续移位示例</li>
                <li>• <strong>图10</strong>：落和几何示意</li>
                <li>• <strong>图11</strong>：两组旋转正圆</li>
                <li>• <strong>图12</strong>：两组旋转椭圆</li>
                <li>• <strong>图13-14</strong>：两组旋转正方形，平面仿射变换</li>
              </ul>
            </div>

            <div className="mt-6">
              <GeometricArtAnimator />
            </div>
          </div>
        </section>

        {/* 章节总结 */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-slate-50 to-slate-100 border border-slate-200 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">📚 章节总结</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <h3 className="font-semibold text-slate-800 mb-2">基础图形</h3>
                <ul className="space-y-1 text-slate-700 text-sm">
                  <li>✓ <strong>Circle</strong>：绘制圆形</li>
                  <li>✓ <strong>Ellipse</strong>：绘制椭圆</li>
                  <li>✓ <strong>Rectangle</strong>：绘制矩形</li>
                  <li>✓ <strong>Polygon</strong>：绘制多边形</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-slate-800 mb-2">生成艺术与填充</h3>
                <ul className="space-y-1 text-slate-700 text-sm">
                  <li>✓ <strong>几何图案</strong>：圆、椭圆、正方形组合</li>
                  <li>✓ <strong>fill_between</strong>：横向填充</li>
                  <li>✓ <strong>fill_betweenx</strong>：纵向填充</li>
                  <li>✓ <strong>阴影</strong>：3D视觉效果</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-slate-800 mb-2">仿射变换</h3>
                <ul className="space-y-1 text-slate-700 text-sm">
                  <li>✓ <strong>旋转</strong>：rotation_deg参数</li>
                  <li>✓ <strong>平移</strong>：改变xy坐标</li>
                  <li>✓ <strong>缩放</strong>：调整width/height</li>
                  <li>✓ <strong>变换矩阵</strong>：仿射变换数学</li>
                </ul>
              </div>
            </div>
            <div className="mt-6 p-4 bg-pink-50 rounded-lg border-l-4 border-pink-500">
              <p className="text-pink-900 text-sm">
                <strong>💡 核心洞察</strong>：
                Patches是Matplotlib的面向对象绘图核心，每个图形都是一个独立的对象，拥有位置、大小、颜色、透明度等属性。
                通过组合多个patches，可以创作复杂的几何艺术。仿射变换使图形能够旋转、缩放、平移，
                为数据可视化和艺术创作提供了无限可能。在科学可视化中，patches用于标注特定区域、
                绘制误差带、创建自定义图例等。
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
                <div className="p-4 bg-pink-50 rounded-lg">
                  <h4 className="font-semibold text-pink-900 mb-2">Patches对象</h4>
                  <div className="text-sm text-pink-800 space-y-1">
                    <div>• matplotlib.patches模块提供各种形状</div>
                    <div>• 每个patch是独立的图形对象</div>
                    <div>• 通过ax.add_patch()添加到坐标轴</div>
                    <div>• 可设置facecolor、edgecolor、alpha等</div>
                  </div>
                </div>

                <div className="p-4 bg-rose-50 rounded-lg">
                  <h4 className="font-semibold text-rose-900 mb-2">常用图形</h4>
                  <div className="text-sm text-rose-800 space-y-1 text-xs">
                    <div className="font-mono bg-white p-1 rounded">Circle(xy, radius)</div>
                    <div className="font-mono bg-white p-1 rounded">Ellipse(xy, width, height)</div>
                    <div className="font-mono bg-white p-1 rounded">Rectangle(xy, width, height)</div>
                    <div className="font-mono bg-white p-1 rounded">Polygon(xy)</div>
                    <div className="font-mono bg-white p-1 rounded">Wedge(center, r, theta1, theta2)</div>
                  </div>
                </div>

                <div className="p-4 bg-red-50 rounded-lg">
                  <h4 className="font-semibold text-red-900 mb-2">填充函数</h4>
                  <div className="text-sm text-red-800 space-y-1">
                    <div>• <strong>fill_between</strong>：填充两条曲线之间区域</div>
                    <div>• <strong>fill_betweenx</strong>：纵向填充</div>
                    <div>• where参数：条件填充</div>
                    <div>• 用于误差带、置信区间可视化</div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <h4 className="font-semibold text-blue-900 mb-2">仿射变换</h4>
                  <div className="text-sm text-blue-800 space-y-1">
                    <div>• <strong>旋转</strong>：rotation_deg或angle参数</div>
                    <div>• <strong>平移</strong>：修改中心坐标xy</div>
                    <div>• <strong>缩放</strong>：调整width、height、radius</div>
                    <div>• 变换矩阵：[x', y'] = A · [x, y] + b</div>
                  </div>
                </div>

                <div className="p-4 bg-green-50 rounded-lg">
                  <h4 className="font-semibold text-green-900 mb-2">生成艺术</h4>
                  <div className="text-sm text-green-800 space-y-1">
                    <div>• 通过循环批量生成图形</div>
                    <div>• 参数化控制位置、大小、颜色</div>
                    <div>• 创造对称、重复、渐变图案</div>
                    <div>• 结合数学函数（sin、cos）产生规律美</div>
                  </div>
                </div>

                <div className="p-4 bg-purple-50 rounded-lg">
                  <h4 className="font-semibold text-purple-900 mb-2">应用场景</h4>
                  <div className="text-sm text-purple-800 space-y-1">
                    <div>• 标注图表特定区域</div>
                    <div>• 绘制误差带、置信区间</div>
                    <div>• 创作几何艺术作品</div>
                    <div>• 可视化最小二乘等算法</div>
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
                <h4 className="font-semibold text-slate-700">基础图形</h4>
                <div className="space-y-2 text-xs">
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    Circle((x, y), radius)
                  </div>
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    Ellipse((x, y), width, height)
                  </div>
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    Rectangle((x, y), width, height)
                  </div>
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    Polygon([(x1,y1), (x2,y2), ...])
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <h4 className="font-semibold text-slate-700">填充与阴影</h4>
                <div className="space-y-2 text-xs">
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    fill_between(x, y1, y2)
                  </div>
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    fill_betweenx(y, x1, x2)
                  </div>
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    patch.set_shadow(True)
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <h4 className="font-semibold text-slate-700">添加与样式</h4>
                <div className="space-y-2 text-xs">
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    ax.add_patch(patch)
                  </div>
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    patch.set_facecolor(&apos;color&apos;)
                  </div>
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    patch.set_edgecolor(&apos;color&apos;)
                  </div>
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    patch.set_alpha(0.5)
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 仿射变换数学 */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-xl p-6">
            <h2 className="text-xl font-bold text-slate-800 mb-4">📐 仿射变换数学</h2>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="p-4 bg-white rounded-lg">
                <div className="text-2xl mb-2">🔄</div>
                <div className="font-semibold text-slate-800 mb-1">旋转变换</div>
                <div className="text-xs text-slate-600 font-mono bg-slate-50 p-2 rounded mt-2">
                  x&apos; = x·cos(θ) - y·sin(θ)
                  <br/>
                  y&apos; = x·sin(θ) + y·cos(θ)
                </div>
              </div>
              <div className="p-4 bg-white rounded-lg">
                <div className="text-2xl mb-2">↔️</div>
                <div className="font-semibold text-slate-800 mb-1">缩放变换</div>
                <div className="text-xs text-slate-600 font-mono bg-slate-50 p-2 rounded mt-2">
                  x&apos; = sx · x
                  <br/>
                  y&apos; = sy · y
                </div>
              </div>
              <div className="p-4 bg-white rounded-lg">
                <div className="text-2xl mb-2">➡️</div>
                <div className="font-semibold text-slate-800 mb-1">平移变换</div>
                <div className="text-xs text-slate-600 font-mono bg-slate-50 p-2 rounded mt-2">
                  x&apos; = x + tx
                  <br/>
                  y&apos; = y + ty
                </div>
              </div>
            </div>
            <div className="mt-4 p-4 bg-indigo-100 rounded text-sm text-indigo-900">
              <strong>矩阵表示</strong>：仿射变换可用矩阵表示 [x&apos;, y&apos;]ᵀ = A·[x, y]ᵀ + b，
              其中A是2×2线性变换矩阵，b是平移向量。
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
              {Array.from({ length: 13 }, (_, i) => i + 1).map(num => (
                <div key={num} className="flex items-center gap-2 text-slate-700">
                  <code className="bg-slate-100 px-2 py-1 rounded text-xs">
                    BK_2_Ch12_{num.toString().padStart(2, '0')}.ipynb
                  </code>
                  <span>小节 12.{num}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 p-3 bg-pink-50 rounded text-sm text-pink-800">
              📁 代码位置：<code className="bg-pink-100 px-1 rounded">books/Book2_Beauty-of-Data-Visualization/Book2_Ch12_Python_Codes/</code>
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
                  <li>• 平面几何：圆、椭圆、多边形性质</li>
                  <li>• 线性代数：仿射变换、变换矩阵</li>
                  <li>• 三角函数：旋转角度计算</li>
                  <li>• 参数方程：椭圆、圆的参数化表示</li>
                </ul>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-amber-900">实际应用</h4>
                <ul className="text-sm text-amber-800 space-y-1">
                  <li>• 数据可视化：标注、误差带、置信区间</li>
                  <li>• 计算机图形学：2D图形渲染</li>
                  <li>• 生成艺术：算法艺术创作</li>
                  <li>• 科学可视化：标记特定区域</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <footer className="mt-16 text-center text-slate-500 text-sm border-t pt-8">
          <p>Book 2: 可视之美 | Chapter 12: Patches - 几何图形</p>
          <p className="mt-1 text-slate-400 italic">&quot;Mathematics is the art of giving the same name to different things.&quot; — Henri Poincaré</p>
        </footer>
      </main>
    </div>
  );
}
