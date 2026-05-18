import Link from 'next/link';
import ContourExplorerLab from '@/components/book2/ContourExplorerLab';
import GaussianContourAnimator from '@/components/book2/GaussianContourAnimator';
import ContourExtractionDemo from '@/components/book2/ContourExtractionDemo';

export default function Chapter16() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book2" className="text-emerald-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 2目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">第16章</span>
          </div>
          <h1 className="text-5xl font-bold mb-4">三维等高线</h1>
          <p className="text-2xl text-emerald-100 mb-2">3D Contours · 空间等高线与投影技术</p>
          <p className="text-emerald-200">从空间等高线到三元高斯分布，掌握7种等高线可视化技法</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <Link href="/book2/ch15" className="text-emerald-600 hover:text-emerald-800 flex items-center gap-2 font-semibold">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch15 三维曲面进阶</span>
          </Link>
          <Link href="/book2/ch17" className="text-emerald-600 hover:text-emerald-800 flex items-center gap-2 font-semibold">
            <span>Ch17 下一章</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border-l-4 border-emerald-500 p-6 mb-12 rounded-r-lg">
          <h2 className="text-2xl font-bold text-emerald-900 mb-3">🗺️ 章节概览</h2>
          <p className="text-emerald-800 leading-relaxed mb-4">
            三维等高线是理解三维数据结构的强大工具，本章系统讲解空间等高线的绘制和应用。
            包括沿三个方向获取等高线、特定等高线提取、以及四维数据的可视化等技法。
            通过等高线，可以将复杂的三维曲面"切片"展示，揭示函数在不同高度或位置的等值特征。
            特别是16.3可视化四维数据，包含了大量丰富的图表（图7-17），展示了等高线的多种应用场景。
          </p>
          <div className="grid md:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="text-2xl mb-2">📊</div>
              <div className="font-semibold text-emerald-900">空间等高线</div>
              <div className="text-sm text-emerald-700">沿不同方向切片</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="text-2xl mb-2">🎯</div>
              <div className="font-semibold text-emerald-900">投影技术</div>
              <div className="text-sm text-emerald-700">等高线平面投影</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="text-2xl mb-2">🧭</div>
              <div className="font-semibold text-emerald-900">极坐标</div>
              <div className="text-sm text-emerald-700">极坐标等高线</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="text-2xl mb-2">📈</div>
              <div className="font-semibold text-emerald-900">三元高斯</div>
              <div className="text-sm text-emerald-700">多元分布可视化</div>
            </div>
          </div>
        </div>

        {/* 16.1 沿三个方向获取等高线 */}
        <section className="mb-12">
          <div className="bg-white rounded-xl border-2 border-emerald-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                16.1
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-slate-800">沿三个方向获取等高线</h3>
                <p className="text-slate-600">沿z、x、y方向的空间等高线切片</p>
              </div>
            </div>
            <div className="mt-6">
              <ContourExplorerLab />
            </div>
          </div>
        </section>

        {/* 16.2 特定等高线 */}
        <section className="mb-12">
          <div className="bg-white rounded-xl border-2 border-teal-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-teal-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                16.2
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-slate-800">特定等高线</h3>
                <p className="text-slate-600">提取特定等高线数值和极坐标等高线</p>
              </div>
            </div>

            <div className="mt-4 p-4 bg-gradient-to-r from-teal-50 to-cyan-50 rounded-lg border-l-4 border-teal-500">
              <p className="text-teal-900 text-sm mb-2">
                <strong>📊 核心内容</strong>
              </p>
              <ul className="text-teal-800 text-sm space-y-1">
                <li>• <strong>提取特定等高线数值</strong>：对于单位面 (x₁² + x₂² = 1)，提取等高线并映射到曲面</li>
                <li>• <strong>自定义二次型可视化</strong>：定义 f(x) = x^T Q x，将单位圆映射到曲面上</li>
                <li>• <strong>等高线坐标提取</strong>：使用偏导数方法 ∂f/∂x₁ = 0, ∂f/∂x₂ = 0 找到等高线</li>
                <li>• <strong>投影与映射</strong>：将三维等高线投影到二维平面，展示等值线结构</li>
              </ul>
            </div>

            <div className="mt-6">
              <ContourExtractionDemo />
            </div>
          </div>
        </section>

        {/* 16.3 可视化四维数据 */}
        <section className="mb-12">
          <div className="bg-white rounded-xl border-2 border-cyan-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                16.3
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-slate-800">可视化四维数据</h3>
                <p className="text-slate-600">三维曲面与等高线的丰富展示</p>
              </div>
            </div>
            <div className="mt-4 p-4 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-lg border-l-4 border-cyan-500">
              <p className="text-cyan-900 text-sm mb-2">
                <strong>📊 本节包含丰富的可视化内容</strong>
              </p>
              <ul className="text-cyan-800 text-sm space-y-1">
                <li>• <strong>图7</strong>：三种不同切片方式的等高线"豆腐块"</li>
                <li>• <strong>图8</strong>：垂直x₃切片层</li>
                <li>• <strong>图9-10</strong>：沿z方向获取等高线（8个示例）</li>
                <li>• <strong>图11-12</strong>：可视化三维面数切片（x、y方向）</li>
                <li>• <strong>图13-14</strong>：等单位面对应坐标绘制特定曲面（8个示例）</li>
                <li>• <strong>图15</strong>：提取等高线坐标</li>
                <li>• <strong>图16</strong>：用等高线有交线</li>
                <li>• <strong>图17</strong>：沿三个不同方向切豆腐（21个三维等高线组合）</li>
              </ul>
            </div>
            
            {/* 交互组件：三元高斯分布动画器 */}
            <div className="mt-6">
              <GaussianContourAnimator />
            </div>
          </div>
        </section>

        {/* 章节总结 */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-slate-50 to-slate-100 border border-slate-200 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">📚 章节总结</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <h3 className="font-semibold text-slate-800 mb-2">空间等高线</h3>
                <ul className="space-y-1 text-slate-700 text-sm">
                  <li>✓ <strong>沿z方向</strong>：水平切片</li>
                  <li>✓ <strong>沿x、y方向</strong>：垂直切片</li>
                  <li>✓ <strong>contour3D</strong>：三维等高线</li>
                  <li>✓ <strong>多方向组合</strong>：全面展示</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-slate-800 mb-2">投影与坐标</h3>
                <ul className="space-y-1 text-slate-700 text-sm">
                  <li>✓ <strong>平面投影</strong>：等高线到2D平面</li>
                  <li>✓ <strong>极坐标</strong>：圆形等高线</li>
                  <li>✓ <strong>坐标提取</strong>：获取等高线数据</li>
                  <li>✓ <strong>交线绘制</strong>：曲面相交</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-slate-800 mb-2">高级应用</h3>
                <ul className="space-y-1 text-slate-700 text-sm">
                  <li>✓ <strong>三元高斯</strong>：多元正态分布</li>
                  <li>✓ <strong>等概率面</strong>：概率密度等高线</li>
                  <li>✓ <strong>协方差</strong>：分布形态</li>
                  <li>✓ <strong>机器学习</strong>：决策边界</li>
                </ul>
              </div>
            </div>
            <div className="mt-6 p-4 bg-emerald-50 rounded-lg border-l-4 border-emerald-500">
              <p className="text-emerald-900 text-sm">
                <strong>💡 核心洞察</strong>：
                等高线将三维数据降维展示，通过不同高度的切片揭示函数的等值特征。
                沿不同方向的等高线提供了多角度的观察视角，帮助理解复杂的三维结构。
                极坐标等高线特别适合展示具有径向对称性的数据。
                三元高斯分布的等高线是椭球面，直观展示了多元正态分布的几何结构。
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
                <div className="p-4 bg-emerald-50 rounded-lg">
                  <h4 className="font-semibold text-emerald-900 mb-2">空间等高线</h4>
                  <div className="text-sm text-emerald-800 space-y-1">
                    <div>• 沿z方向：f(x,y) = c，水平切片</div>
                    <div>• 沿x方向：f(y,z) = c，垂直于x轴</div>
                    <div>• 沿y方向：f(x,z) = c，垂直于y轴</div>
                    <div>• 多方向结合：全方位理解</div>
                  </div>
                </div>

                <div className="p-4 bg-teal-50 rounded-lg">
                  <h4 className="font-semibold text-teal-900 mb-2">等高线投影</h4>
                  <div className="text-sm text-teal-800 space-y-1">
                    <div>• 将三维等高线投影到平面</div>
                    <div>• offset参数控制投影位置</div>
                    <div>• 帮助理解二维轮廓</div>
                    <div>• 常用于地形图</div>
                  </div>
                </div>

                <div className="p-4 bg-cyan-50 rounded-lg">
                  <h4 className="font-semibold text-cyan-900 mb-2">极坐标等高线</h4>
                  <div className="text-sm text-cyan-800 space-y-1">
                    <div>• 使用(r, θ)坐标系</div>
                    <div>• 适合径向对称函数</div>
                    <div>• 圆形或螺旋形等高线</div>
                    <div>• 转换：x=r·cos(θ), y=r·sin(θ)</div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="p-4 bg-sky-50 rounded-lg">
                  <h4 className="font-semibold text-sky-900 mb-2">坐标提取</h4>
                  <div className="text-sm text-sky-800 space-y-1">
                    <div>• 从等高线对象获取坐标</div>
                    <div>• allsegs属性：所有线段</div>
                    <div>• 用于数据分析和处理</div>
                    <div>• 可导出为数据文件</div>
                  </div>
                </div>

                <div className="p-4 bg-blue-50 rounded-lg">
                  <h4 className="font-semibold text-blue-900 mb-2">曲面交线</h4>
                  <div className="text-sm text-blue-800 space-y-1">
                    <div>• 两个曲面相交形成的曲线</div>
                    <div>• 平面与曲面的交线</div>
                    <div>• 隐式方程求解</div>
                    <div>• 空间几何应用</div>
                  </div>
                </div>

                <div className="p-4 bg-violet-50 rounded-lg">
                  <h4 className="font-semibold text-violet-900 mb-2">三元高斯分布</h4>
                  <div className="text-sm text-violet-800 space-y-1">
                    <div>• 三维正态分布</div>
                    <div>• 等高线为椭球面</div>
                    <div>• 协方差矩阵决定形状</div>
                    <div>• 用于多元统计分析</div>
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
                <h4 className="font-semibold text-slate-700">等高线绘制</h4>
                <div className="space-y-2 text-xs">
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    ax.contour3D(X, Y, Z)
                  </div>
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    ax.contour(X, Y, Z, zdir=&apos;z&apos;)
                  </div>
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    levels=[v1, v2, ...]
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <h4 className="font-semibold text-slate-700">投影与坐标</h4>
                <div className="space-y-2 text-xs">
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    offset=z0  # 投影位置
                  </div>
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    contour.allsegs  # 提取坐标
                  </div>
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    np.meshgrid(r, theta)  # 极坐标
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <h4 className="font-semibold text-slate-700">分布函数</h4>
                <div className="space-y-2 text-xs">
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    scipy.stats.multivariate_normal
                  </div>
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    .pdf(pos)  # 概率密度
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 数学公式 */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-teal-50 to-cyan-50 border border-teal-200 rounded-xl p-6">
            <h2 className="text-xl font-bold text-slate-800 mb-4">📐 核心数学公式</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 bg-white rounded-lg">
                <div className="font-semibold text-slate-800 mb-2">等高线方程</div>
                <div className="text-xs text-slate-600 bg-slate-50 p-3 rounded font-mono">
                  f(x, y, z) = c
                  <br/>
                  沿z方向: f(x, y) = c, z固定
                  <br/>
                  沿x方向: f(y, z) = c, x固定
                </div>
              </div>

              <div className="p-4 bg-white rounded-lg">
                <div className="font-semibold text-slate-800 mb-2">极坐标转换</div>
                <div className="text-xs text-slate-600 bg-slate-50 p-3 rounded font-mono">
                  x = r·cos(θ)
                  <br/>
                  y = r·sin(θ)
                  <br/>
                  r = √(x² + y²)
                </div>
              </div>

              <div className="p-4 bg-white rounded-lg">
                <div className="font-semibold text-slate-800 mb-2">三元高斯分布</div>
                <div className="text-xs text-slate-600 bg-slate-50 p-3 rounded font-mono">
                  f(x) = (2π)^(-3/2)|Σ|^(-1/2)
                  <br/>
                  × exp(-½(x-μ)ᵀΣ⁻¹(x-μ))
                </div>
              </div>

              <div className="p-4 bg-white rounded-lg">
                <div className="font-semibold text-slate-800 mb-2">等概率面</div>
                <div className="text-xs text-slate-600 bg-slate-50 p-3 rounded font-mono">
                  (x-μ)ᵀΣ⁻¹(x-μ) = k²
                  <br/>
                  k: 马氏距离
                </div>
              </div>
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
                  <li>• 等高线理论：水平集方法</li>
                  <li>• 隐式曲线：f(x,y,z)=c的几何</li>
                  <li>• 多元微积分：梯度与等高线</li>
                  <li>• 协方差矩阵：椭球的几何意义</li>
                </ul>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-amber-900">实际应用</h4>
                <ul className="text-sm text-amber-800 space-y-1">
                  <li>• 地理信息：地形等高线图</li>
                  <li>• 气象学：等压线、等温线</li>
                  <li>• 机器学习：决策边界可视化</li>
                  <li>• 优化问题：目标函数等高线</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <footer className="mt-16 text-center text-slate-500 text-sm border-t pt-8">
          <p>Book 2: 可视之美 | Chapter 16: 三维等高线</p>
          <p className="mt-1 text-slate-400 italic">&quot;The greatest value of a picture is when it forces us to notice what we never expected to see.&quot; — John Tukey</p>
        </footer>
      </main>
    </div>
  );
}
