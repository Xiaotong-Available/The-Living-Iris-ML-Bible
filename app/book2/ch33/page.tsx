import Link from 'next/link';
import BezierCurveExplorer from '@/components/book2/BezierCurveExplorer';
import BezierGallery from '@/components/book2/BezierGallery';
import IrisCurveDemo from '@/components/book2/IrisCurveDemo';

export default function Chapter33() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book2" className="text-blue-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 2目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">第33章</span>
          </div>
          <h1 className="text-5xl font-bold mb-4">贝塞尔曲线</h1>
          <p className="text-2xl text-blue-100 mb-2">Bézier Curves</p>
          <p className="text-blue-200">从线性插值到高阶曲线的优雅数学</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <Link href="/book2/ch32" className="text-blue-600 hover:text-blue-800 flex items-center gap-2 font-semibold">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch32 Dirichlet分布</span>
          </Link>
          <Link href="/book2/ch34" className="text-blue-600 hover:text-blue-800 flex items-center gap-2 font-semibold">
            <span>Ch34 下一章</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        <section className="mb-16">
          <div className="bg-gradient-to-r from-blue-100 to-cyan-100 rounded-2xl p-8 border-2 border-blue-300">
            <h2 className="text-3xl font-bold text-blue-900 mb-4">33.1 贝塞尔曲线</h2>
            <div className="text-blue-800 space-y-4">
              <p className="text-lg">
                <strong>贝塞尔曲线（Bézier curve）</strong>是计算机图形学中最重要的数学曲线之一。
                它由法国工程师Pierre Bézier在1960年代为雷诺汽车设计车身时发明，
                现已广泛应用于字体设计、矢量图形、动画缓动等领域。
              </p>
              
              <div className="bg-white rounded-lg p-5">
                <h3 className="font-bold text-blue-900 mb-3">核心概念</h3>
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <strong>控制点</strong>：定义曲线形状的关键点<br/>
                    <strong>阶数</strong>：等于控制点数量减1
                  </div>
                  <div>
                    <strong>局部控制性</strong>：调整单个控制点只影响局部形状<br/>
                    <strong>平滑曲线</strong>：天然产生光滑的曲线
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <div className="bg-gradient-to-r from-green-100 to-emerald-100 rounded-2xl p-8 border-2 border-green-300">
            <h2 className="text-3xl font-bold text-green-900 mb-4">33.2 一阶</h2>
            <div className="text-green-800 space-y-4">
              <p className="text-lg">
                一阶贝塞尔曲线是最简单的形式，本质上就是<strong>两点之间的线性插值（lerp）</strong>。
                给定两个端点P₀和P₁，以及参数t ∈ [0, 1]，曲线上的点B(t)由线性插值公式确定。
              </p>

              <div className="bg-white rounded-lg p-5">
                <h3 className="font-bold text-green-900 mb-3">lerp函数（线性插值）</h3>
                <div className="text-center my-3 text-lg font-mono bg-green-50 p-3 rounded-lg">
                  B(t) = P₀·(1-t) + P₁·t = P₀ + t·(P₁ - P₀)
                </div>
                <div className="grid md:grid-cols-4 gap-3 text-sm">
                  <div className="p-2 bg-green-50 rounded">
                    <strong>t=0</strong>：B(0) = P₀（起点）
                  </div>
                  <div className="p-2 bg-green-50 rounded">
                    <strong>t=1</strong>：B(1) = P₁（终点）
                  </div>
                  <div className="p-2 bg-green-50 rounded">
                    <strong>t=0.5</strong>：中点
                  </div>
                  <div className="p-2 bg-green-50 rounded">
                    <strong>结果</strong>：一条直线
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <div className="bg-gradient-to-r from-cyan-100 to-sky-100 rounded-2xl p-8 border-2 border-cyan-300">
            <h2 className="text-3xl font-bold text-cyan-900 mb-4">33.3 二阶</h2>
            <div className="text-cyan-800 space-y-4">
              <p className="text-lg">
                二阶贝塞尔曲线由<strong>3个控制点</strong>定义：两个端点P₀、P₂和一个中间控制点P₁。
                构造过程是"两次lerp"——先在两对相邻点之间分别插值，再对结果插值。
                这种递归结构是<strong>De Casteljau算法</strong>的核心。
              </p>

              <div className="bg-white rounded-lg p-5">
                <h3 className="font-bold text-cyan-900 mb-3">二阶贝塞尔曲线构造</h3>
                <div className="space-y-2 text-sm">
                  <div className="p-2 bg-cyan-50 rounded">
                    <strong>第一步</strong>：Q₀(t) = lerp(P₀, P₁, t)，Q₁(t) = lerp(P₁, P₂, t)
                  </div>
                  <div className="p-2 bg-cyan-50 rounded">
                    <strong>第二步</strong>：B(t) = lerp(Q₀, Q₁, t)
                  </div>
                  <div className="p-2 bg-cyan-50 rounded">
                    <strong>展开</strong>：B(t) = P₀·(1-t)² + 2·P₁·t·(1-t) + P₂·t²
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white rounded-lg p-4">
                  <h4 className="font-semibold text-cyan-900 mb-2">🎯 控制点作用</h4>
                  <p className="text-sm text-cyan-700">
                    P₀、P₂是端点，曲线必定通过<br/>
                    P₁是控制点，曲线被"吸引"但不通过
                  </p>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <h4 className="font-semibold text-cyan-900 mb-2">📐 几何性质</h4>
                  <p className="text-sm text-cyan-700">
                    曲线在端点处的切线方向指向相邻控制点<br/>
                    所有二阶贝塞尔曲线都是抛物线段
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <div className="bg-gradient-to-r from-indigo-100 to-violet-100 rounded-2xl p-8 border-2 border-indigo-300">
            <h2 className="text-3xl font-bold text-indigo-900 mb-4">33.4 三阶与高阶</h2>
            <div className="text-indigo-800 space-y-4">
              <p className="text-lg">
                <strong>三阶贝塞尔曲线</strong>由4个控制点定义，是实践中最常用的形式。
                SVG路径、字体轮廓（TrueType、OpenType）、CSS动画缓动函数都基于三阶贝塞尔曲线。
                它在平滑性和可控性之间达到最佳平衡。
              </p>

              <div className="bg-white rounded-lg p-5">
                <h3 className="font-bold text-indigo-900 mb-3">通用Bernstein多项式公式</h3>
                <div className="text-center my-3 text-lg font-mono bg-indigo-50 p-3 rounded-lg">
                  B(t) = Σᵢ C(n,i)·tⁱ·(1-t)ⁿ⁻ⁱ·Pᵢ
                </div>
                <p className="text-sm">
                  其中 C(n,i) = n! / (i!·(n-i)!) 是二项式系数，n是阶数，Pᵢ是控制点。
                </p>
              </div>

              <div className="grid md:grid-cols-4 gap-3">
                <div className="bg-white rounded-lg p-3">
                  <h4 className="font-semibold text-indigo-900 text-sm">1阶</h4>
                  <p className="text-xs text-indigo-700">2点，直线</p>
                </div>
                <div className="bg-white rounded-lg p-3">
                  <h4 className="font-semibold text-indigo-900 text-sm">2阶</h4>
                  <p className="text-xs text-indigo-700">3点，抛物线段</p>
                </div>
                <div className="bg-white rounded-lg p-3 border-2 border-indigo-400">
                  <h4 className="font-semibold text-indigo-900 text-sm">3阶 ⭐</h4>
                  <p className="text-xs text-indigo-700">4点，最常用</p>
                </div>
                <div className="bg-white rounded-lg p-3">
                  <h4 className="font-semibold text-indigo-900 text-sm">4阶+</h4>
                  <p className="text-xs text-indigo-700">复杂形状</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <BezierCurveExplorer />
        </section>

        <section className="mb-16">
          <BezierGallery />
        </section>

        <section className="mb-16">
          <div className="bg-gradient-to-r from-pink-100 to-rose-100 rounded-2xl p-8 border-2 border-pink-300">
            <h2 className="text-3xl font-bold text-pink-900 mb-4">33.5 三维空间与RGB色彩</h2>
            <div className="text-pink-800 space-y-4">
              <p className="text-lg">
                贝塞尔曲线可以扩展到<strong>三维空间</strong>。当我们将3D坐标(x, y, z)同时解释为RGB颜色值时，
                贝塞尔曲线不仅定义了空间路径，更创造了<strong>平滑的颜色渐变</strong>。
              </p>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white rounded-lg p-4">
                  <h4 className="font-semibold text-pink-900 mb-2">🎨 颜色即坐标</h4>
                  <p className="text-sm text-pink-700">
                    起点 [0,0,0] = 黑色<br/>
                    终点 [1,1,1] = 白色<br/>
                    中间控制点 = 随机RGB值<br/>
                    曲线颜色 = 当前坐标
                  </p>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <h4 className="font-semibold text-pink-900 mb-2">📊 阶数与复杂度</h4>
                  <p className="text-sm text-pink-700">
                    1阶：黑→白直接渐变<br/>
                    2阶：经过1个中间色<br/>
                    3阶+：复杂的颜色过渡路径
                  </p>
                </div>
              </div>

              <div className="p-4 bg-gradient-to-r from-black via-purple-500 to-white rounded-lg">
                <p className="text-sm text-white text-center font-semibold">
                  💡 示例：黑色 → 紫色 → 白色的贝塞尔颜色渐变路径
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <div className="bg-gradient-to-r from-purple-100 to-indigo-100 rounded-2xl p-8 border-2 border-purple-300">
            <h2 className="text-3xl font-bold text-purple-900 mb-4">33.6 鸢尾花曲线</h2>
            <div className="text-purple-800 space-y-4">
              <p className="text-lg">
                <strong>鸢尾花曲线</strong>是贝塞尔曲线的艺术应用典范。通过叠加数百条三阶贝塞尔曲线，
                每条曲线的控制点由连续变化的角度参数化（使用椭圆坐标），
                配合从深蓝到浅蓝的渐变色谱和透明度，创造出类似鸢尾花花瓣的优雅图案。
              </p>

              <div className="bg-white rounded-lg p-4">
                <h4 className="font-semibold text-purple-900 mb-2">📐 控制点公式</h4>
                <p className="text-sm text-purple-700 font-mono">
                  X = [0, A₁·cos(θ₁), A₂·cos(θ₂), cos(θ₃)]<br/>
                  Y = [0, B₁·sin(θ₁), B₂·sin(θ₂), sin(θ₃)]
                </p>
                <p className="text-xs text-purple-600 mt-2">
                  A、B是椭圆参数，θ连续变化产生平滑过渡
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <IrisCurveDemo />
        </section>

        <section className="mb-12">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border-2 border-blue-200 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-blue-900 mb-4">🎯 核心洞察与应用</h2>
            <div className="text-blue-800 space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-bold text-blue-900 mb-2">数学之美</h3>
                  <ul className="text-sm space-y-1 list-disc list-inside">
                    <li><strong>递归构造</strong>：从lerp到任意阶曲线</li>
                    <li><strong>端点插值</strong>：曲线必定通过首尾点</li>
                    <li><strong>凸包性质</strong>：曲线不会超出控制点范围</li>
                    <li><strong>变差缩减</strong>：曲线比控制多边形更平滑</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold text-blue-900 mb-2">实际应用</h3>
                  <ul className="text-sm space-y-1 list-disc list-inside">
                    <li><strong>字体设计</strong>：TrueType/OpenType轮廓</li>
                    <li><strong>矢量图形</strong>：SVG路径、Illustrator</li>
                    <li><strong>动画缓动</strong>：CSS cubic-bezier()</li>
                    <li><strong>算法艺术</strong>：鸢尾花曲线等生成艺术</li>
                  </ul>
                </div>
              </div>
              
              <div className="mt-4 p-4 bg-white rounded-lg">
                <p className="text-sm text-blue-700">
                  <strong>设计哲学</strong>：
                  贝塞尔曲线的核心思想是"递归线性插值"——通过反复应用最简单的lerp操作，
                  构造出任意复杂度的曲线。这种从简单到复杂的递归构造方式，
                  不仅数学优雅，更便于计算机实现。今天你看到的每个字母、每个图标，
                  背后都有贝塞尔曲线的身影。
                </p>
              </div>
            </div>
          </div>
        </section>

        <footer className="mt-16 text-center text-slate-500 text-sm border-t pt-8">
          <p>Book 2: 可视之美 | Chapter 33: 贝塞尔曲线</p>
        </footer>
      </main>
    </div>
  );
}
