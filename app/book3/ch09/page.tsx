'use client';

import Link from 'next/link';
import EccentricityDemo from '@/components/book3/EccentricityDemo';
import ConicParameterDemo from '@/components/book3/ConicParameterDemo';
import SuperellipseExplorer from '@/components/book3/SuperellipseExplorer';
import ConicSectionsGallery from '@/components/book3/ConicSectionsGallery';

export default function Chapter09() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book3" className="text-indigo-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 3目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">
              第09章
            </span>
          </div>
          <h1 className="text-5xl font-bold mb-4">圆锥曲线进阶</h1>
          <p className="text-2xl text-indigo-100 mb-2">Conic Sections</p>
          <p className="text-indigo-200">离心率、参数变化、超椭圆与一般形式</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <Link 
            href="/book3/ch08" 
            className="text-indigo-600 hover:text-indigo-800 flex items-center gap-2 font-semibold"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch08 椭圆</span>
          </Link>
          <Link 
            href="/book3/ch10" 
            className="text-indigo-600 hover:text-indigo-800 flex items-center gap-2 font-semibold"
          >
            <span>Ch10 下一章</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        {/* 章节概述 */}
        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border-l-4 border-indigo-500 p-6 mb-12 rounded-r-lg">
          <h2 className="text-xl font-bold text-indigo-900 mb-3">📚 本章内容</h2>
          <p className="text-indigo-800 mb-4">
            本章深入探讨圆锥曲线的进阶性质，包括离心率变化、参数对曲线形状的影响、
            超椭圆（Lp空间）以及圆锥曲线的一般方程形式。
          </p>
          <div className="grid md:grid-cols-4 gap-3">
            <div className="bg-white p-3 rounded">
              <strong className="text-blue-700">9.1</strong>
              <div className="text-sm text-slate-600">离心率</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-green-700">9.2-9.3</strong>
              <div className="text-sm text-slate-600">参数变化</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-purple-700">9.4</strong>
              <div className="text-sm text-slate-600">超椭圆</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-pink-700">9.5</strong>
              <div className="text-sm text-slate-600">一般形式</div>
            </div>
          </div>
        </div>

        {/* 9.1 离心率 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-blue-200">
            9.1 离心率
          </h2>
          
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              离心率e是描述圆锥曲线偏离圆形程度的重要参数。通过方程 y² - (e²-1)x² - 2x = 0，
              可以观察到随着e从0到3变化，曲线形状的演变过程。
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded">
                <strong className="text-blue-700">方程形式:</strong>
                <div className="font-mono text-sm text-slate-700 mt-2">
                  y² - (e²-1)x² - 2x = 0
                </div>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-green-700">参数范围:</strong>
                <div className="text-sm text-slate-700 mt-2">
                  e ∈ [0, 3], 颜色渐变显示
                </div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <EccentricityDemo />
          </div>
        </section>

        {/* 9.2 离心率：联系不同类型圆锥曲线 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-green-200">
            9.2 离心率：联系不同类型圆锥曲线
          </h2>
          
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              不同类型圆锥曲线可以通过<strong className="text-blue-700">离心率（eccentricity）</strong>e联系起来：
            </p>
            
            <div className="bg-white p-4 rounded mb-4">
              <div className="font-mono text-lg text-center text-green-700 mb-3">
                x₂² = 2px₁ + (e²-1)x₁²,  e ≥ 0  <span className="text-slate-600">(1)</span>
              </div>
            </div>

            <div className="bg-gradient-to-br from-slate-50 to-slate-100 p-4 rounded-lg border-2 border-slate-200 mb-4">
              <h4 className="font-semibold text-slate-800 mb-3 text-center">图3. 离心率变化条件下一组圆锥曲线</h4>
              <p className="text-sm text-slate-700 mb-3">
                正圆的离心率 e = 0，椭圆的离心率 0 {'<'} e {'<'} 1，抛物线离心率 e = 1，双曲线离心率 e {'>'} 1。(1) 对应的这一组曲线共用 (0, 0) 这个顶点。
              </p>
              <p className="text-sm text-slate-700">
                当 p = 1 时，离心率 e 取不同数值，可以得到如图 3 所示一组锥曲线。
              </p>
            </div>
          </div>

          <div className="mb-8">
            <EccentricityDemo />
          </div>
        </section>

        {/* 9.3 一组有趣的圆锥曲线 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-purple-200">
            9.3 一组有趣的圆锥曲线
          </h2>
          
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              本节介绍一组有趣的圆锥曲线，解析式如下：
            </p>
            
            <div className="bg-white p-4 rounded mb-4">
              <div className="font-mono text-lg text-center text-purple-700 mb-3">
                x₁²/m² + x₂²/n² - 2λx₁x₂/(mn) = 1  <span className="text-slate-600">(2)</span>
              </div>
              <p className="text-sm text-slate-700 mt-3">
                其中，m {'>'} 0，n {'>'} 0。
              </p>
            </div>

            <p className="text-sm text-slate-700 mb-4">
              上式以某种形式同时"兼顾"首轴，x₁x₂ = 1 类抛物线，参数 ρ 可以认为调节双曲线或者椭圆。
            </p>

            <div className="space-y-4">
              {/* 图4: m=n=1 情况 */}
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-800 mb-3 text-center">图4. m = n = 1，不同 λ 值的四种情况</h4>
                <p className="text-sm text-slate-700 mb-3">
                  点 (±m, 0)、(0, ±n) 都是定 (2) 也就是这四个点在曲线上。
                </p>
                <p className="text-sm text-slate-700 mb-3">
                  当 m ≈ n = 1 时，当 ρ ≈ 0，圆锥曲线以纵轴交。而且 |ρ| {'>'} 1 时，椭圆变成四部分。而如图 5 所示为六条曲线均为方正。
                </p>
                <div className="grid md:grid-cols-4 gap-3 text-xs mt-3">
                  <div className="bg-white p-3 rounded text-center">
                    <div className="font-semibold text-blue-700 mb-2">(a) 0 ≤ ρ ≤ 2</div>
                    <p className="text-slate-600">双曲线曲线族，中心在原点</p>
                  </div>
                  <div className="bg-white p-3 rounded text-center">
                    <div className="font-semibold text-green-700 mb-2">(b) 0 ≤ ρ ≤ 1</div>
                    <p className="text-slate-600">椭圆曲线族变化</p>
                  </div>
                  <div className="bg-white p-3 rounded text-center">
                    <div className="font-semibold text-purple-700 mb-2">(c) -1 ≤ ρ ≤ 0</div>
                    <p className="text-slate-600">双曲线另一方向</p>
                  </div>
                  <div className="bg-white p-3 rounded text-center">
                    <div className="font-semibold text-orange-700 mb-2">(d) -1 ≤ ρ ≤ 0</div>
                    <p className="text-slate-600">形状越接近线段</p>
                  </div>
                </div>
              </div>

              {/* 特殊情况：直线 */}
              <div className="bg-white p-4 rounded border-2 border-purple-200">
                <h4 className="font-semibold text-purple-800 mb-3">特殊情况：退化为直线</h4>
                <p className="text-sm text-slate-700 mb-3">
                  当 m = n = 1 时，且 ρ = -1 时，(2) 也对应两条直线。
                </p>
                <div className="bg-slate-50 p-3 rounded font-mono text-center text-purple-700">
                  x - y = 1,  x - y = -1  <span className="text-slate-600">(4)</span>
                </div>
              </div>

              {/* 图6: m=2, n=1 情况 */}
              <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-4 rounded-lg">
                <h4 className="font-semibold text-amber-800 mb-3 text-center">图6. m = 2, n = 1，圆锥曲线随 ρ 变化</h4>
                <p className="text-sm text-slate-700 mb-3">
                  图 6 所示为 m = 2，n = 1，圆锥曲线随 ρ 变化，ρ 的变化范围为 [-2, 2]。
                </p>
                <div className="grid md:grid-cols-2 gap-3 text-xs mt-3">
                  <div className="bg-white p-3 rounded">
                    <div className="font-semibold text-blue-700 mb-2">(a) 0 ≤ ρ ≤ 2</div>
                    <p className="text-slate-600">双曲线族，ρ 从 0 增加到 2</p>
                  </div>
                  <div className="bg-white p-3 rounded">
                    <div className="font-semibold text-green-700 mb-2">(b) -2 ≤ ρ ≤ 0</div>
                    <p className="text-slate-600">双曲线另一方向变化</p>
                  </div>
                </div>
              </div>

              <div className="bg-slate-100 p-4 rounded italic text-sm text-slate-700">
                💡 <strong>Python代码参考：</strong>Bk3_Ch9_02.py 绘制图 4、图 5 和图 6 几幅图像。
              </div>
            </div>
          </div>
        </section>

        {/* 9.4 特殊椭圆：和给定矩形相切 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-rose-200">
            9.4 特殊椭圆：和给定矩形相切
          </h2>
          
          <div className="bg-gradient-to-r from-rose-50 to-pink-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              这一节，我们要在特殊条件约束下绘制椭圆。
            </p>
            <p className="text-slate-700 mb-4">
              给定如图 7 所示的三类矩形，假定它们的中心都位于原点。本节绘制和矩形四个边相切的椭圆。椭圆可以是正椭圆，也可以是旋转椭圆。
            </p>

            {/* 图7: 三种矩形 */}
            <div className="bg-gradient-to-br from-slate-50 to-slate-100 p-4 rounded-lg border-2 border-slate-200 mb-4">
              <h4 className="font-semibold text-slate-800 mb-3 text-center">图7. m, n 为矩形的半边长</h4>
              <div className="grid md:grid-cols-3 gap-4 text-sm">
                <div className="bg-white p-3 rounded text-center">
                  <div className="font-semibold text-blue-700 mb-2">(a) 正方形</div>
                  <div className="font-mono text-xs mb-1">边长：2m × 2n</div>
                  <p className="text-slate-600">m = n 的情况</p>
                </div>
                <div className="bg-white p-3 rounded text-center">
                  <div className="font-semibold text-green-700 mb-2">(b) 横向矩形</div>
                  <div className="font-mono text-xs mb-1">边长：2m × 2n</div>
                  <p className="text-slate-600">m {'>'} n 的情况</p>
                </div>
                <div className="bg-white p-3 rounded text-center">
                  <div className="font-semibold text-purple-700 mb-2">(c) 纵向矩形</div>
                  <div className="font-mono text-xs mb-1">边长：2m × 2n</div>
                  <p className="text-slate-600">m {'<'} n 的情况</p>
                </div>
              </div>
            </div>

            {/* 推导过程 */}
            <div className="space-y-4">
              <div className="bg-white p-4 rounded">
                <h4 className="font-semibold text-slate-800 mb-3">解析式推导</h4>
                <p className="text-sm text-slate-700 mb-3">
                  对上一节 (2) 稍作修改，得到如下解析式：
                </p>
                <div className="bg-slate-50 p-3 rounded font-mono text-center mb-3">
                  x₁²/m² + x₂²/n² - 2ρx₁x₂/(mn) = 1 - ρ²  <span className="text-slate-600">(5)</span>
                </div>
                <p className="text-sm text-slate-700">
                  ρ 取值范围在 -1 和 1 之间。大家很快就会发现参数 ρ 影响椭圆的倾斜程度。
                </p>
              </div>

              <div className="bg-white p-4 rounded">
                <p className="text-sm text-slate-700 mb-3">
                  (5) 可以进一步写成：
                </p>
                <div className="bg-slate-50 p-3 rounded font-mono text-sm text-center mb-3">
                  1/(1-ρ²) · (x₁²/m² + x₂²/n² - 2ρx₁x₂/(mn)) = 1  <span className="text-slate-600">(6)</span>
                </div>
                <p className="text-sm text-slate-700">
                  如图 8 所示，以短形的中心为原点构建平面直角坐标系，容易计算到矩形和椭圆相切的切点 A、B、C、D 的坐标为：
                </p>
                <div className="bg-slate-50 p-3 rounded font-mono text-sm text-center">
                  A(m, ρn),  B(ρm, n),  C(-m, -ρn),  D(-ρm, -n)  <span className="text-slate-600">(7)</span>
                </div>
              </div>

              <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded">
                <div className="flex items-start gap-2">
                  <span className="text-2xl">⚠️</span>
                  <p className="text-sm text-amber-900">
                    请大家格外注意 AC 连线，我们将在本系列丛书的条直线和条直线这条直线。
                  </p>
                </div>
              </div>

              {/* 图8说明 */}
              <div className="bg-gradient-to-br from-cyan-50 to-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold text-cyan-800 mb-3 text-center">图8. 椭圆和矩形相切的四个切点</h4>
                <p className="text-sm text-slate-700 text-center">
                  标注了四个切点 A、B、C、D 的位置，以及矩形的半边长 m 和 n
                </p>
              </div>
            </div>
          </div>

          {/* 正椭圆 */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-blue-900 mb-4">正椭圆</h3>
            
            <p className="text-sm text-slate-700 mb-3">
              当 ρ = 0 时，椭圆为正椭圆，即，
            </p>
            
            <div className="bg-white p-4 rounded mb-4">
              <div className="font-mono text-lg text-center text-blue-700">
                x₁²/m² + x₂²/n² = 1  <span className="text-slate-600">(8)</span>
              </div>
            </div>

            <p className="text-sm text-slate-700 mb-3">
              如图 9 所示，椭圆和矩形相切的四个切点 A、B、C、D 的坐标为：
            </p>

            <div className="bg-white p-4 rounded mb-4">
              <div className="font-mono text-center text-blue-700">
                A(m, 0),  B(0, n),  C(-m, 0),  D(0, -n)  <span className="text-slate-600">(9)</span>
              </div>
            </div>

            <div className="bg-gradient-to-br from-slate-50 to-slate-100 p-4 rounded-lg border-2 border-slate-200">
              <h4 className="font-semibold text-slate-800 mb-3 text-center">图9. 当 ρ = 0 时，四个切点的位置</h4>
              <p className="text-sm text-slate-700 text-center">
                正椭圆情况下，四个切点分别位于矩形四条边的中点
              </p>
            </div>
          </div>

          {/* 线段 */}
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-green-900 mb-4">线段</h3>
            
            <p className="text-sm text-slate-700 mb-3">
              当 ρ = 1 时，椭圆退化为一条线段，对应解析式为：
            </p>
            
            <div className="bg-white p-4 rounded mb-4">
              <div className="font-mono text-center text-green-700">
                x₁/m - x₂/n = 0  <span className="text-slate-600">(10)</span>
              </div>
            </div>

            <p className="text-sm text-slate-700 mb-3">
              当 ρ = -1 时，椭圆也是一条线段：
            </p>

            <div className="bg-white p-4 rounded mb-4">
              <div className="font-mono text-center text-green-700">
                x₁/m + x₂/n = 0  <span className="text-slate-600">(11)</span>
              </div>
            </div>

            <p className="text-sm text-slate-700 mb-3">
              两种情况对应的图像为图 10。
            </p>

            <div className="bg-gradient-to-br from-slate-50 to-slate-100 p-4 rounded-lg border-2 border-slate-200">
              <h4 className="font-semibold text-slate-800 mb-3 text-center">图10. 当 ρ = ±1 时，椭圆退化成线段</h4>
              <p className="text-sm text-slate-700 text-center">
                两条对角线分别对应 ρ = 1 和 ρ = -1 的情况
              </p>
            </div>
          </div>

          {/* 旋转椭圆 */}
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-purple-900 mb-4">旋转椭圆</h3>
            
            <p className="text-sm text-slate-700 mb-4">
              图 11 所示为，当 m = n，椭圆形状随参数 ρ 变化。当 ρ 靠近 0 时，椭圆形状越接近正圆；ρ 的绝对值越靠近 1，椭圆越扁，形状越接近线段。此外，请大家格外关注切点位置随 ρ 如何移动。
            </p>

            <div className="bg-gradient-to-br from-slate-50 to-slate-100 p-4 rounded-lg border-2 border-slate-200 mb-4">
              <h4 className="font-semibold text-slate-800 mb-3 text-center">图11. m = n 时，和给定正方形相切椭圆</h4>
              <div className="grid md:grid-cols-2 gap-4 text-sm mt-3">
                <div className="bg-white p-3 rounded">
                  <div className="font-semibold text-blue-700 mb-2">(a) -1 {'<'} ρ ≤ 0</div>
                  <p className="text-slate-600">椭圆从线段逐渐变圆，逆时针旋转方向</p>
                </div>
                <div className="bg-white p-3 rounded">
                  <div className="font-semibold text-green-700 mb-2">(b) 0 ≤ ρ {'<'} 1</div>
                  <p className="text-slate-600">椭圆从圆形逐渐变扁，顺时针旋转方向</p>
                </div>
              </div>
            </div>

            <p className="text-sm text-slate-700 mb-4">
              图 12 和图 13 分别展示 m {'>'} n 和 m {'<'} n 两种情况条件下，椭圆形状随 ρ 变化。
            </p>

            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-gradient-to-br from-orange-50 to-amber-50 p-4 rounded-lg">
                <h4 className="font-semibold text-orange-800 mb-3 text-center">图12. m {'>'} n 时，和给定矩形相切椭圆</h4>
                <div className="space-y-2 text-xs">
                  <div className="bg-white p-2 rounded">
                    <strong className="text-blue-700">(a) -1 {'<'} ρ ≤ 0</strong>
                    <p className="text-slate-600">椭圆形状变化</p>
                  </div>
                  <div className="bg-white p-2 rounded">
                    <strong className="text-green-700">(b) 0 ≤ ρ {'<'} 1</strong>
                    <p className="text-slate-600">椭圆形状变化</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-teal-50 to-cyan-50 p-4 rounded-lg">
                <h4 className="font-semibold text-teal-800 mb-3 text-center">图13. m {'<'} n 时，和给定矩形相切椭圆</h4>
                <div className="space-y-2 text-xs">
                  <div className="bg-white p-2 rounded">
                    <strong className="text-blue-700">(a) -1 {'<'} ρ ≤ 0</strong>
                    <p className="text-slate-600">椭圆形状变化</p>
                  </div>
                  <div className="bg-white p-2 rounded">
                    <strong className="text-green-700">(b) 0 {'<'} ρ {'<'} 1</strong>
                    <p className="text-slate-600">椭圆形状变化</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 二元高斯分布 */}
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-lg">
            <h3 className="text-xl font-bold text-indigo-900 mb-4">二元高斯分布</h3>
            
            <p className="text-sm text-slate-700 mb-4">
              我们之所以讨论这种特殊族的椭圆，是因为它和<strong className="text-blue-700">二元高斯分布（bivariate Gaussian distribution）</strong>的概率密度函数数据集密度相关。
              二元高斯分布的概率密度函数 f<sub>X,Y</sub>(x,y) 解析式如下：
            </p>

            <div className="bg-white p-4 rounded overflow-x-auto">
              <div className="font-mono text-sm text-center text-indigo-700 mb-2">
                f<sub>X,Y</sub>(x,y) = 1/(2πσ<sub>X</sub>σ<sub>Y</sub>√(1-ρ²<sub>XY</sub>)) × exp[-1/(2(1-ρ²<sub>XY</sub>)) × ((x-μ<sub>X</sub>)/σ<sub>X</sub>)² - 2ρ<sub>XY</sub>((x-μ<sub>X</sub>)/σ<sub>X</sub>)((y-μ<sub>Y</sub>)/σ<sub>Y</sub>) + ((y-μ<sub>Y</sub>)/σ<sub>Y</sub>)²]
              </div>
              <div className="text-right text-slate-600 text-sm">(12)</div>
            </div>

            <div className="bg-white p-4 rounded mt-4">
              <p className="text-sm text-slate-700 mb-2">
                其中，μ<sub>X</sub> 和 μ<sub>Y</sub> 分别为随机变量 X、Y 的期望值。σ<sub>X</sub> 和 σ<sub>Y</sub> 分别为随机变量 X、Y 的方差；ρ<sub>XY</sub> 为 X 和 Y 线性相关系数，取值区间为 (-1, 1)。
              </p>
              <p className="text-sm text-slate-700">
                相信大家已经 (12) 看到了 (6)。
              </p>
            </div>
          </div>
        </section>

        {/* 超椭圆（移到后面作为额外内容） */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-cyan-200">
            超椭圆与Lp空间
          </h2>
          
          <div className="bg-gradient-to-r from-cyan-50 to-sky-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              超椭圆是Lp度量空间的可视化，通过改变参数p和q，可以得到从星形到方形的各种形状。
              当p=q=2时，就是我们熟悉的欧几里得距离对应的圆形。
            </p>
            <div className="bg-white p-4 rounded mb-4">
              <div className="font-mono text-center text-cyan-700 mb-3">
                (|x₁/a|^p + |x₂/b|^q)^(1/q) = 1
              </div>
              <div className="grid md:grid-cols-4 gap-2 text-xs">
                <div>
                  <strong className="text-blue-700">p,q=0.5:</strong> 星形
                </div>
                <div>
                  <strong className="text-green-700">p,q=1:</strong> 菱形
                </div>
                <div>
                  <strong className="text-purple-700">p,q=2:</strong> 圆形
                </div>
                <div>
                  <strong className="text-pink-700">p,q=3:</strong> 方形
                </div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <SuperellipseExplorer />
          </div>
        </section>

        {/* 9.5 圆锥曲线的一般形式 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-pink-200">
            9.5 圆锥曲线的一般形式
          </h2>
          
          <div className="bg-gradient-to-r from-pink-50 to-rose-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              圆锥曲线的一般方程可以表示为 Ax₁² + Bx₁x₂ + Cx₂² + Dx₁ + Ex₂ + F = 0。
              通过判别式 B²-4AC 的值，可以判断曲线类型。
            </p>
            <div className="bg-white p-4 rounded">
              <div className="font-mono text-center text-pink-700 mb-3">
                Ax₁² + Bx₁x₂ + Cx₂² + Dx₁ + Ex₂ + F = 0
              </div>
              <div className="grid md:grid-cols-3 gap-3 text-sm">
                <div className="text-center">
                  <strong className="text-blue-700">B²-4AC {'<'} 0</strong>
                  <div className="text-xs text-slate-600">椭圆或圆</div>
                </div>
                <div className="text-center">
                  <strong className="text-green-700">B²-4AC = 0</strong>
                  <div className="text-xs text-slate-600">抛物线</div>
                </div>
                <div className="text-center">
                  <strong className="text-purple-700">B²-4AC {'>'} 0</strong>
                  <div className="text-xs text-slate-600">双曲线</div>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <ConicSectionsGallery />
          </div>
        </section>

        {/* 9.6 参数的几何意义 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-amber-200">
            9.6 参数的几何意义
          </h2>
          
          <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              在一般方程中，各参数具有明确的几何意义，理解这些参数可以帮助我们直观把握曲线的形状和位置。
            </p>

            {/* 二次项系数的作用 */}
            <div className="bg-white p-6 rounded-lg mb-6">
              <h3 className="text-lg font-bold text-amber-900 mb-4">二次项系数 A, B, C 的作用</h3>
              
              <div className="grid md:grid-cols-3 gap-4 mb-4">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg border-2 border-blue-200">
                  <div className="text-center mb-3">
                    <div className="text-2xl font-bold text-blue-700 mb-2">A 和 C</div>
                    <div className="text-sm text-slate-700">控制曲线的扁平程度</div>
                  </div>
                  <div className="bg-white p-3 rounded text-xs text-slate-700">
                    <div className="font-semibold mb-2">视觉效果：</div>
                    <ul className="space-y-1">
                      <li>• A 控制 x₁ 方向的伸缩</li>
                      <li>• C 控制 x₂ 方向的伸缩</li>
                      <li>• A/C 比值决定长宽比</li>
                    </ul>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg border-2 border-green-200">
                  <div className="text-center mb-3">
                    <div className="text-2xl font-bold text-green-700 mb-2">B</div>
                    <div className="text-sm text-slate-700">控制曲线的旋转角度</div>
                  </div>
                  <div className="bg-white p-3 rounded text-xs text-slate-700">
                    <div className="font-semibold mb-2">视觉效果：</div>
                    <ul className="space-y-1">
                      <li>• B = 0：主轴平行坐标轴</li>
                      <li>• B ≠ 0：曲线有旋转</li>
                      <li>• |B| 越大，旋转越明显</li>
                    </ul>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-lg border-2 border-purple-200">
                  <div className="text-center mb-3">
                    <div className="text-2xl font-bold text-purple-700 mb-2">判别式</div>
                    <div className="text-sm text-slate-700">B² - 4AC</div>
                  </div>
                  <div className="bg-white p-3 rounded text-xs text-slate-700">
                    <div className="font-semibold mb-2">决定曲线类型：</div>
                    <ul className="space-y-1">
                      <li>• {'<'} 0：椭圆族</li>
                      <li>• = 0：抛物线族</li>
                      <li>• {'>'} 0：双曲线族</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* 一次项系数的作用 */}
            <div className="bg-white p-6 rounded-lg mb-6">
              <h3 className="text-lg font-bold text-amber-900 mb-4">一次项系数 D, E 的作用</h3>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-cyan-50 to-cyan-100 p-4 rounded-lg">
                  <div className="text-center mb-3">
                    <div className="text-xl font-bold text-cyan-700 mb-2">D 和 E</div>
                    <div className="text-sm text-slate-700">控制曲线的平移</div>
                  </div>
                  <div className="bg-white p-3 rounded text-xs">
                    <div className="space-y-2 text-slate-700">
                      <p><strong>• D：</strong>在 x₁ 方向的平移量</p>
                      <p><strong>• E：</strong>在 x₂ 方向的平移量</p>
                      <p className="text-blue-600 font-semibold mt-3">
                        💡 这两个参数决定曲线中心的位置
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-rose-50 to-rose-100 p-4 rounded-lg">
                  <div className="text-center mb-3">
                    <div className="text-xl font-bold text-rose-700 mb-2">F</div>
                    <div className="text-sm text-slate-700">常数项</div>
                  </div>
                  <div className="bg-white p-3 rounded text-xs">
                    <div className="space-y-2 text-slate-700">
                      <p><strong>作用：</strong>整体缩放调整</p>
                      <p>• 影响曲线的大小</p>
                      <p>• 配合其他参数确定曲线位置</p>
                      <p className="text-rose-600 font-semibold mt-3">
                        💡 F 的符号和大小影响曲线是否存在
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 参数组合效果示意 */}
            <div className="bg-gradient-to-br from-slate-50 to-slate-100 p-6 rounded-lg border-2 border-slate-300">
              <h3 className="text-lg font-bold text-slate-800 mb-4 text-center">参数组合的视觉效果</h3>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="bg-white p-4 rounded">
                    <div className="font-semibold text-blue-700 mb-2">标准位置（无旋转）</div>
                    <div className="font-mono text-sm text-slate-700 mb-2">B = 0</div>
                    <p className="text-xs text-slate-600">
                      曲线主轴与坐标轴平行，形状最"规整"，易于识别和计算
                    </p>
                  </div>
                  
                  <div className="bg-white p-4 rounded">
                    <div className="font-semibold text-green-700 mb-2">标准位置（中心在原点）</div>
                    <div className="font-mono text-sm text-slate-700 mb-2">D = E = 0</div>
                    <p className="text-xs text-slate-600">
                      曲线中心位于原点，关于原点对称
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="bg-white p-4 rounded">
                    <div className="font-semibold text-purple-700 mb-2">旋转情况</div>
                    <div className="font-mono text-sm text-slate-700 mb-2">B ≠ 0</div>
                    <p className="text-xs text-slate-600">
                      出现交叉项 Bx₁x₂，曲线相对坐标轴有旋转角度
                    </p>
                  </div>
                  
                  <div className="bg-white p-4 rounded">
                    <div className="font-semibold text-orange-700 mb-2">平移情况</div>
                    <div className="font-mono text-sm text-slate-700 mb-2">D ≠ 0 或 E ≠ 0</div>
                    <p className="text-xs text-slate-600">
                      曲线中心偏离原点，整体发生平移
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 9.7 圆锥曲线一般式 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-indigo-200">
            9.7 圆锥曲线一般式
          </h2>
          
          {/* 基本形式 */}
          <div className="bg-gradient-to-r from-indigo-50 to-blue-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-indigo-900 mb-4">圆锥曲线的一般形式</h3>
            
            <p className="text-slate-700 mb-4">
              圆锥曲线的一般形式如下：
            </p>

            <div className="bg-white p-6 rounded-lg mb-6 border-2 border-indigo-200">
              <div className="text-center">
                <div className="inline-block bg-gradient-to-r from-indigo-100 to-blue-100 px-6 py-4 rounded-lg">
                  <div className="font-mono text-2xl text-indigo-700 mb-2">
                    Ax₁² + Bx₁x₂ + Cx₂² + Dx₁ + Ex₂ + F = 0
                  </div>
                  <div className="text-sm text-slate-600">(26)</div>
                </div>
              </div>
            </div>

            {/* 参数说明 */}
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-3">📊 二次项（决定形状）</h4>
                <div className="space-y-2 text-sm text-slate-700">
                  <div className="flex items-center gap-2">
                    <span className="font-mono bg-white px-2 py-1 rounded">Ax₁²</span>
                    <span>x₁ 方向的二次项</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono bg-white px-2 py-1 rounded">Cx₂²</span>
                    <span>x₂ 方向的二次项</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono bg-white px-2 py-1 rounded">Bx₁x₂</span>
                    <span className="text-green-700 font-semibold">交叉项（旋转）</span>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-cyan-50 to-sky-50 p-4 rounded-lg">
                <h4 className="font-semibold text-cyan-900 mb-3">📍 一次项和常数项（位置和大小）</h4>
                <div className="space-y-2 text-sm text-slate-700">
                  <div className="flex items-center gap-2">
                    <span className="font-mono bg-white px-2 py-1 rounded">Dx₁</span>
                    <span>x₁ 方向的一次项</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono bg-white px-2 py-1 rounded">Ex₂</span>
                    <span>x₂ 方向的一次项</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono bg-white px-2 py-1 rounded">F</span>
                    <span>常数项</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 满足不同条件的分类 */}
          <div className="bg-gradient-to-r from-violet-50 to-purple-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-violet-900 mb-4">满足下列条件，圆锥曲线为正圆</h3>
            
            <div className="bg-white p-6 rounded-lg mb-4 border-l-4 border-blue-500">
              <div className="text-center mb-3">
                <div className="inline-block bg-blue-50 px-6 py-3 rounded-lg">
                  <div className="font-mono text-xl text-blue-700">
                    Ax₁² + Cx₂² + Dx₁ + Ex₂ + F = 0,  A = C
                  </div>
                  <div className="text-sm text-slate-600 mt-2">(27)</div>
                </div>
              </div>
              <div className="bg-blue-50 p-4 rounded mt-4">
                <div className="text-sm text-slate-700">
                  <strong className="text-blue-700">条件解读：</strong>
                  <ul className="mt-2 space-y-1 ml-4">
                    <li>• <strong>A = C：</strong>x₁ 和 x₂ 方向的二次项系数相等</li>
                    <li>• <strong>B = 0：</strong>无交叉项，无旋转</li>
                    <li>• 这保证了曲线在各个方向上的"曲率"相同，形成正圆</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* 椭圆条件 */}
          <div className="bg-gradient-to-r from-emerald-50 to-green-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-emerald-900 mb-4">满足下列条件，圆锥曲线为正椭圆、即没有旋转</h3>
            
            <div className="bg-white p-6 rounded-lg mb-4 border-l-4 border-green-500">
              <div className="text-center mb-3">
                <div className="inline-block bg-green-50 px-6 py-3 rounded-lg">
                  <div className="font-mono text-xl text-green-700">
                    Ax₁² + Cx₂² + Dx₁ + Ex₂ + F = 0,  A ≠ C,  AC {'>'} 0
                  </div>
                  <div className="text-sm text-slate-600 mt-2">(28)</div>
                </div>
              </div>
              <div className="bg-green-50 p-4 rounded mt-4">
                <div className="text-sm text-slate-700">
                  <strong className="text-green-700">条件解读：</strong>
                  <ul className="mt-2 space-y-1 ml-4">
                    <li>• <strong>A ≠ C：</strong>两个方向的二次项系数不同，形成椭圆而非圆</li>
                    <li>• <strong>AC {'>'} 0：</strong>A 和 C 同号（都为正或都为负）</li>
                    <li>• <strong>B = 0：</strong>无交叉项，主轴平行于坐标轴</li>
                    <li>• 这种椭圆的长轴和短轴分别平行于 x₁ 和 x₂ 轴</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* 双曲线条件 */}
          <div className="bg-gradient-to-r from-rose-50 to-pink-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-rose-900 mb-4">满足下列条件，圆锥曲线为正双曲线</h3>
            
            <div className="bg-white p-6 rounded-lg mb-4 border-l-4 border-rose-500">
              <div className="text-center mb-3">
                <div className="inline-block bg-rose-50 px-6 py-3 rounded-lg">
                  <div className="font-mono text-xl text-rose-700">
                    Ax₁² + Cx₂² + Dx₁ + Ex₂ + F = 0,  AC {'<'} 0
                  </div>
                  <div className="text-sm text-slate-600 mt-2">(29)</div>
                </div>
              </div>
              <div className="bg-rose-50 p-4 rounded mt-4">
                <div className="text-sm text-slate-700">
                  <strong className="text-rose-700">条件解读：</strong>
                  <ul className="mt-2 space-y-1 ml-4">
                    <li>• <strong>AC {'<'} 0：</strong>A 和 C 异号（一正一负）</li>
                    <li>• <strong>B = 0：</strong>无交叉项，渐近线平行于坐标轴</li>
                    <li>• 这保证了方程的两个二次项符号相反，形成双曲线</li>
                    <li>• A 为正时，开口朝 x₁ 方向；C 为正时，开口朝 x₂ 方向</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* 抛物线条件 */}
          <div className="bg-gradient-to-r from-amber-50 to-yellow-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-amber-900 mb-4">满足下列条件一条件，圆锥曲线为正抛物线</h3>
            
            <div className="bg-white p-6 rounded-lg mb-4 border-l-4 border-amber-500">
              <div className="text-center mb-3">
                <div className="inline-block bg-amber-50 px-6 py-3 rounded-lg">
                  <div className="space-y-2">
                    <div className="font-mono text-lg text-amber-700">
                      Ax₁² + Dx₁ + Ex₂ + F = 0
                    </div>
                    <div className="font-mono text-lg text-amber-700">
                      Cx₂² + Dx₁ + Ex₂ + F = 0
                    </div>
                  </div>
                  <div className="text-sm text-slate-600 mt-2">(30)</div>
                </div>
              </div>
              <div className="bg-amber-50 p-4 rounded mt-4">
                <div className="text-sm text-slate-700">
                  <strong className="text-amber-700">条件解读：</strong>
                  <ul className="mt-2 space-y-2 ml-4">
                    <li>• <strong>只有一个二次项：</strong>要么只有 Ax₁²，要么只有 Cx₂²</li>
                    <li>• <strong>第一种情况：</strong>Ax₁² + Dx₁ + Ex₂ + F = 0（开口朝 x₂ 方向）</li>
                    <li>• <strong>第二种情况：</strong>Cx₂² + Dx₁ + Ex₂ + F = 0（开口朝 x₁ 方向）</li>
                    <li>• 缺少其中一个二次项是抛物线的关键特征</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-amber-100 border-l-4 border-amber-600 p-4 rounded">
              <div className="flex items-start gap-3">
                <span className="text-3xl">⚠️</span>
                <div className="text-sm text-amber-900">
                  <strong>注意当 B ≠ 0 时，</strong>圆锥曲线有旋转，需要通过 B² - 4AC 判别式来确定曲线类型：
                  <div className="mt-3 space-y-1 ml-4">
                    <div>• <strong>B² - 4AC {'<'} 0：</strong>圆锥曲线为椭圆</div>
                    <div>• <strong>B² - 4AC = 0：</strong>圆锥曲线为抛物线</div>
                    <div>• <strong>B² - 4AC {'>'} 0：</strong>圆锥曲线为双曲线</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 矩阵运算式 */}
          <div className="bg-gradient-to-r from-slate-50 to-gray-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-900 mb-4">矩阵运算式</h3>
            
            <p className="text-slate-700 mb-4">
              把 (26) 写成矩阵运算式形式：
            </p>

            <div className="bg-white p-6 rounded-lg border-2 border-slate-300 mb-6">
              <div className="text-center mb-4">
                <div className="inline-block bg-slate-100 px-6 py-4 rounded-lg">
                  <div className="font-mono text-lg text-slate-800">
                    <div className="mb-2">
                      <sup>1</sup>/<sub>2</sub> [x₁  x₂] [<span className="inline-block text-center w-12">2A</span>  <span className="inline-block text-center w-12">B</span>] [x₁] + [D] [x₁] + F = 0
                    </div>
                    <div className="ml-32">
                      [<span className="inline-block text-center w-12">B</span>  <span className="inline-block text-center w-12">2C</span>] [x₂]   [E] [x₂]
                    </div>
                  </div>
                  <div className="text-sm text-slate-600 mt-3">(31)</div>
                </div>
              </div>

              <div className="bg-slate-50 p-4 rounded">
                <p className="text-sm text-slate-700 mb-3">
                  <strong className="text-slate-900">矩阵形式的优势：</strong>
                </p>
                <ul className="space-y-2 text-sm text-slate-700 ml-4">
                  <li>• 更紧凑的表示方式</li>
                  <li>• 便于进行线性变换和旋转分析</li>
                  <li>• 二次型矩阵的特征值与圆锥曲线类型相关</li>
                </ul>
              </div>
            </div>

            <p className="text-slate-700 mb-4">进一步写成：</p>

            <div className="bg-white p-6 rounded-lg border-2 border-slate-300 mb-6">
              <div className="text-center mb-4">
                <div className="inline-block bg-slate-100 px-6 py-4 rounded-lg">
                  <div className="font-mono text-xl text-slate-800">
                    <sup>1</sup>/<sub>2</sub> <strong>x</strong><sup>T</sup><strong>Q</strong><strong>x</strong> + <strong>w</strong><sup>T</sup><strong>x</strong> + F = 0
                  </div>
                  <div className="text-sm text-slate-600 mt-3">(32)</div>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4 mt-6">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="font-semibold text-blue-900 mb-2 text-center">矩阵 Q</div>
                  <div className="bg-white p-3 rounded">
                    <div className="font-mono text-center text-sm text-slate-800">
                      <strong>Q</strong> = [2A   B ]
                    </div>
                    <div className="font-mono text-center text-sm text-slate-800">
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[ B   2C]
                    </div>
                  </div>
                  <p className="text-xs text-slate-700 mt-3 text-center">(33a)</p>
                  <p className="text-xs text-slate-600 mt-2">二次型矩阵，对称矩阵</p>
                </div>

                <div className="bg-green-50 p-4 rounded-lg">
                  <div className="font-semibold text-green-900 mb-2 text-center">向量 w</div>
                  <div className="bg-white p-3 rounded">
                    <div className="font-mono text-center text-sm text-slate-800">
                      <strong>w</strong> = [D]
                    </div>
                    <div className="font-mono text-center text-sm text-slate-800">
                      &nbsp;&nbsp;&nbsp;&nbsp;[E]
                    </div>
                  </div>
                  <p className="text-xs text-slate-700 mt-3 text-center">(33b)</p>
                  <p className="text-xs text-slate-600 mt-2">一次项系数向量</p>
                </div>

                <div className="bg-purple-50 p-4 rounded-lg">
                  <div className="font-semibold text-purple-900 mb-2 text-center">向量 x</div>
                  <div className="bg-white p-3 rounded">
                    <div className="font-mono text-center text-sm text-slate-800">
                      <strong>x</strong> = [x₁]
                    </div>
                    <div className="font-mono text-center text-sm text-slate-800">
                      &nbsp;&nbsp;&nbsp;&nbsp;[x₂]
                    </div>
                  </div>
                  <p className="text-xs text-slate-700 mt-3 text-center">&nbsp;</p>
                  <p className="text-xs text-slate-600 mt-2">坐标向量</p>
                </div>
              </div>
            </div>

            {/* 矩阵Q的性质 */}
            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-6 rounded-lg border-2 border-indigo-200">
              <h4 className="font-semibold text-indigo-900 mb-4 text-center">矩阵 Q 的重要性质</h4>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded">
                  <div className="font-semibold text-indigo-700 mb-3">🔷 对称性</div>
                  <p className="text-sm text-slate-700">
                    Q 是对称矩阵（Q<sup>T</sup> = Q），这保证了它有实特征值和正交特征向量
                  </p>
                </div>

                <div className="bg-white p-4 rounded">
                  <div className="font-semibold text-purple-700 mb-3">🔷 特征值</div>
                  <p className="text-sm text-slate-700">
                    Q 的特征值决定了圆锥曲线的主轴方向和长度，通过特征值分解可以消除交叉项
                  </p>
                </div>

                <div className="bg-white p-4 rounded">
                  <div className="font-semibold text-blue-700 mb-3">🔷 行列式</div>
                  <p className="text-sm text-slate-700">
                    det(Q) = 4AC - B²，与判别式密切相关，符号决定曲线类型
                  </p>
                </div>

                <div className="bg-white p-4 rounded">
                  <div className="font-semibold text-green-700 mb-3">🔷 迹</div>
                  <p className="text-sm text-slate-700">
                    tr(Q) = 2A + 2C = 2(A + C)，在坐标旋转下保持不变
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 判别式的几何意义 */}
          <div className="bg-gradient-to-r from-pink-50 to-rose-50 p-6 rounded-lg">
            <h3 className="text-xl font-bold text-pink-900 mb-4">判别式 B² - 4AC 的几何意义</h3>
            
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <div className="bg-white p-6 rounded-lg border-t-4 border-blue-500">
                <div className="text-center mb-4">
                  <div className="text-3xl mb-2">⭕</div>
                  <div className="font-mono text-xl text-blue-700 font-bold">
                    B² - 4AC {'<'} 0
                  </div>
                </div>
                <div className="space-y-2 text-sm text-slate-700">
                  <div className="bg-blue-50 p-3 rounded">
                    <strong className="text-blue-700">椭圆或圆</strong>
                  </div>
                  <p>• 曲线是闭合的</p>
                  <p>• 有界区域</p>
                  <p>• 两个主轴方向的"弯曲"同向</p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg border-t-4 border-green-500">
                <div className="text-center mb-4">
                  <div className="text-3xl mb-2">⌒</div>
                  <div className="font-mono text-xl text-green-700 font-bold">
                    B² - 4AC = 0
                  </div>
                </div>
                <div className="space-y-2 text-sm text-slate-700">
                  <div className="bg-green-50 p-3 rounded">
                    <strong className="text-green-700">抛物线</strong>
                  </div>
                  <p>• 曲线是开放的</p>
                  <p>• 无界，向一个方向延伸</p>
                  <p>• 只有一个弯曲方向</p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg border-t-4 border-purple-500">
                <div className="text-center mb-4">
                  <div className="text-3xl mb-2">⟡</div>
                  <div className="font-mono text-xl text-purple-700 font-bold">
                    B² - 4AC {'>'} 0
                  </div>
                </div>
                <div className="space-y-2 text-sm text-slate-700">
                  <div className="bg-purple-50 p-3 rounded">
                    <strong className="text-purple-700">双曲线</strong>
                  </div>
                  <p>• 两支分离的曲线</p>
                  <p>• 无界，向两个方向延伸</p>
                  <p>• 两个主轴方向的"弯曲"反向</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg">
              <h4 className="font-semibold text-slate-900 mb-4">💡 判别式不变性</h4>
              <p className="text-sm text-slate-700 mb-3">
                判别式 B² - 4AC 在坐标系旋转和平移变换下保持不变，这是一个重要的<strong className="text-pink-700">不变量</strong>。
              </p>
              <div className="bg-gradient-to-r from-pink-50 to-rose-50 p-4 rounded">
                <p className="text-sm text-slate-700">
                  <strong>几何意义：</strong>无论我们如何旋转或平移坐标系，判别式的值始终相同，
                  因此它真实反映了曲线的内在几何性质——是椭圆、抛物线还是双曲线。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 章节总结 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">
            章节总结
          </h2>

          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-8 rounded-lg">
            <h3 className="text-2xl font-bold text-indigo-900 mb-6">关键要点</h3>
            
            <div className="grid md:grid-cols-4 gap-4 mb-6">
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">🎯</div>
                <div className="font-semibold text-blue-900">离心率</div>
                <div className="text-xs text-slate-600 mt-2">e值决定曲线类型</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">🔄</div>
                <div className="font-semibold text-green-900">参数变化</div>
                <div className="text-xs text-slate-600 mt-2">k和ρ控制形状</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">⬟</div>
                <div className="font-semibold text-purple-900">超椭圆</div>
                <div className="text-xs text-slate-600 mt-2">Lp度量空间</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">📊</div>
                <div className="font-semibold text-pink-900">一般形式</div>
                <div className="text-xs text-slate-600 mt-2">判别式B²-4AC</div>
              </div>
            </div>

            <div className="bg-white p-6 rounded">
              <h4 className="font-semibold text-slate-800 mb-4">核心概念</h4>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">▸</span>
                  <span>离心率e描述了圆锥曲线偏离圆形的程度：e=0是圆，0{'<'}e{'<'}1是椭圆，e=1是抛物线，e{'>'}1是双曲线</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">▸</span>
                  <span>参数k和ρ控制椭圆的旋转和与矩形的相切关系</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">▸</span>
                  <span>超椭圆是Lp度量空间的可视化，p和q决定形状从星形到方形</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-pink-600 mt-1">▸</span>
                  <span>一般形式的判别式 B²-4AC 决定了曲线是椭圆、抛物线还是双曲线</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 mt-1">▸</span>
                  <span>交叉项Bx₁x₂表示曲线有旋转角度</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <nav className="mt-12 pt-8 border-t border-slate-200 flex justify-between items-center">
          <Link 
            href="/book3/ch08" 
            className="px-6 py-3 bg-gradient-to-r from-slate-100 to-slate-200 hover:from-slate-200 hover:to-slate-300 rounded-lg font-semibold text-slate-700 transition-all"
          >
            ← Ch08 椭圆
          </Link>
          <Link 
            href="/book3/ch10" 
            className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-lg font-semibold transition-all"
          >
            Ch10 下一章 →
          </Link>
        </nav>
      </main>
    </div>
  );
}
